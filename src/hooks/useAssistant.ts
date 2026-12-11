/**
 * Hook do Assistente ContaComigo (Fase 11).
 *
 * Gere a conversa: mensagens em memória + persistência opcional e
 * error-safe em `localStorage` (chave `contacomigo:assistant`, máximo de
 * 30 mensagens). Se o storage estiver indisponível ou os dados guardados
 * estiverem corrompidos, a conversa funciona só em memória, sem erros.
 *
 * As respostas vêm sempre da base escrita (`src/data/faq/`) através das
 * funções puras de `src/utils/faq/matching.ts` — nunca são inventadas
 * nem geradas. Pedidos de aconselhamento recebem uma mensagem fixa
 * educativa. O texto do utilizador é tratado como texto simples (o
 * React escapa-o); aqui não há HTML em lado nenhum.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FAQ_ENTRIES } from "../data/faq";
import type { ChatMessage } from "../types";
import { PROGRESS_CHANGED_EVENT } from "../utils/progressStorage";
import { ACHIEVEMENTS_CHANGED_EVENT } from "../utils/achievementsStorage";
import { TOOLS_USED_CHANGED_EVENT } from "../utils/toolsUsed";
import {
  buildAssistantReply,
  findBestMatches,
  isAdviceRequest,
} from "../utils/faq/matching";
import { useProfile } from "./useProfile";

/** Chave de persistência da conversa (prefixo `contacomigo:` — apagada pelo "Eliminar todos os dados"). */
const ASSISTANT_STORAGE_KEY = "contacomigo:assistant";
/** Evento para sincronizar instâncias do hook no mesmo separador. */
const ASSISTANT_CHANGED_EVENT = "contacomigo:assistant-changed";
/** Máximo de mensagens guardadas (utilizador + assistente). */
export const ASSISTANT_MAX_MESSAGES = 30;
/** Comprimento máximo de uma pergunta (imposto também no input). */
export const ASSISTANT_MAX_INPUT_LENGTH = 200;
/** Pequena pausa antes da resposta, para dar ritmo à conversa (desativada com prefers-reduced-motion). */
const TYPING_DELAY_MS = 500;

/** Mensagem fixa para pedidos de aconselhamento — nunca recomendações. */
const ADVICE_ANSWER =
  "Não dou conselhos sobre o que fazer com o teu dinheiro — essa decisão é tua e depende da tua situação. O que sei fazer é explicar conceitos: nos percursos e simuladores encontras risco, juros, orçamento e diversificação explicados passo a passo.";

/** Mensagem honesta quando nenhuma entrada da base corresponde à pergunta. */
const NO_ANSWER_ANSWER =
  "Não tenho resposta para isso. As minhas respostas vêm de uma base escrita sobre o conteúdo do ContaComigo — tenta reformular a pergunta ou escolhe uma das sugestões abaixo.";

/** Confirma, de forma defensiva, que os dados lidos são uma conversa válida. */
function isValidChatMessages(value: unknown): value is ChatMessage[] {
  if (!Array.isArray(value) || value.length > ASSISTANT_MAX_MESSAGES) return false;
  return value.every((m) => {
    if (typeof m !== "object" || m === null) return false;
    const c = m as Record<string, unknown>;
    if (typeof c.id !== "string") return false;
    if (c.role !== "user" && c.role !== "assistant") return false;
    if (typeof c.text !== "string" || typeof c.createdAt !== "string") return false;
    if (c.link !== undefined) {
      if (typeof c.link !== "object" || c.link === null) return false;
      const link = c.link as Record<string, unknown>;
      if (typeof link.label !== "string" || typeof link.to !== "string") return false;
    }
    return true;
  });
}

/** Lê a conversa guardada; devolve null se não houver, e sinaliza problemas de storage. */
function readStoredMessages(): { messages: ChatMessage[]; storageIssue: boolean } {
  try {
    const raw = window.localStorage.getItem(ASSISTANT_STORAGE_KEY);
    if (raw === null) return { messages: [], storageIssue: false };
    const parsed: unknown = JSON.parse(raw);
    if (!isValidChatMessages(parsed)) return { messages: [], storageIssue: true };
    return { messages: parsed, storageIssue: false };
  } catch {
    return { messages: [], storageIssue: true };
  }
}

/** Persiste a conversa (silenciosamente, se o storage estiver indisponível). */
function persistMessages(messages: ChatMessage[]): void {
  try {
    window.localStorage.setItem(
      ASSISTANT_STORAGE_KEY,
      JSON.stringify(messages.slice(-ASSISTANT_MAX_MESSAGES)),
    );
  } catch {
    // Storage indisponível (modo privado, quota, etc.): a conversa continua em memória.
  }
}

/** Eventos que indicam que os dados locais foram apagados ("Eliminar todos os dados"). */
const DATA_CLEARED_EVENTS = [
  PROGRESS_CHANGED_EVENT,
  ACHIEVEMENTS_CHANGED_EVENT,
  TOOLS_USED_CHANGED_EVENT,
];

/** Sugestões iniciais representativas de cada percurso preferido. */
const PATH_SUGGESTION_IDS: Record<string, string[]> = {
  "primeiro-ciclo": ["basics-05", "basics-01"],
  "segundo-ciclo": ["budget-06", "basics-13"],
  "terceiro-ciclo": ["interest-03", "banking-01"],
  "ensino-secundario": ["taxes-01", "credit-05"],
  adultos: ["housing-retirement-01", "budget-11"],
};

export type UseAssistantResult = {
  messages: ChatMessage[];
  /** Verdadeiro durante a pequena pausa antes da resposta do assistente. */
  isTyping: boolean;
  sendQuestion: (text: string) => void;
  clearConversation: () => void;
  /** Verdadeiro se há mensagens que "Limpar conversa" pode apagar. */
  hasConversation: boolean;
  /** Sugestões iniciais (adaptadas ao percurso preferido, se existir). */
  initialSuggestions: { id: string; question: string }[];
  /** Verdadeiro se a conversa não pôde ser lida/guardada no storage. */
  storageUnavailable: boolean;
};

/**
 * Devolve a sequência de sugestões iniciais: duas perguntas do percurso
 * preferido do utilizador (se houver) + perguntas populares para chegar
 * a quatro, sem repetições.
 */
function buildInitialSuggestions(preferredPathId: string | null): { id: string; question: string }[] {
  const picked: { id: string; question: string }[] = [];
  const seen = new Set<string>();
  const push = (ids: string[]): void => {
    for (const id of ids) {
      if (picked.length >= 4) return;
      const entry = FAQ_ENTRIES.find((e) => e.id === id);
      if (entry && !seen.has(id)) {
        seen.add(id);
        picked.push({ id: entry.id, question: entry.question });
      }
    }
  };
  if (preferredPathId !== null) push(PATH_SUGGESTION_IDS[preferredPathId] ?? []);
  push(FAQ_ENTRIES.filter((e) => e.popular).map((e) => e.id));
  return picked;
}

/**
 * Hook do assistente: estado da conversa, envio de perguntas (com a
 * pequena pausa de "a escrever"), limpeza com confirmação e persistência
 * opcional. Não conhece DOM nem estilos — só dados e eventos.
 */
export function useAssistant(): UseAssistantResult {
  const { profile } = useProfile();
  // Lê o storage uma única vez, na inicialização preguiçosa do estado.
  const [initialLoad] = useState(readStoredMessages);
  const [messages, setMessages] = useState<ChatMessage[]>(initialLoad.messages);
  const [storageUnavailable, setStorageUnavailable] = useState(initialLoad.storageIssue);
  const [isTyping, setIsTyping] = useState(false);
  // Espelho em ref: permite calcular o estado seguinte sem efeitos
  // secundários dentro do updater (que o StrictMode pode invocar 2×).
  const messagesRef = useRef<ChatMessage[]>(initialLoad.messages);
  // Pausas pendentes: todas canceláveis ao limpar a conversa ou desmontar.
  const timersRef = useRef<number[]>([]);
  const counterRef = useRef(0);

  const clearPendingTimers = useCallback((): void => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    setIsTyping(false);
  }, []);

  // Limpa pausas pendentes se o componente for desmontado a meio.
  useEffect(() => {
    return () => {
      for (const id of timersRef.current) window.clearTimeout(id);
      timersRef.current = [];
    };
  }, []);

  const refreshFromStorage = useCallback(() => {
    const stored = readStoredMessages();
    messagesRef.current = stored.messages;
    setMessages(stored.messages);
    setStorageUnavailable(stored.storageIssue);
    clearPendingTimers();
  }, [clearPendingTimers]);

  // Sincroniza: limpeza de dados ("Eliminar todos os dados" e importação)
  // e separadores diferentes do mesmo navegador.
  useEffect(() => {
    window.addEventListener(ASSISTANT_CHANGED_EVENT, refreshFromStorage);
    window.addEventListener("storage", refreshFromStorage);
    for (const eventName of DATA_CLEARED_EVENTS) {
      window.addEventListener(eventName, refreshFromStorage);
    }
    return () => {
      window.removeEventListener(ASSISTANT_CHANGED_EVENT, refreshFromStorage);
      window.removeEventListener("storage", refreshFromStorage);
      for (const eventName of DATA_CLEARED_EVENTS) {
        window.removeEventListener(eventName, refreshFromStorage);
      }
    };
  }, [refreshFromStorage]);

  const appendMessages = useCallback(
    (next: ChatMessage[]) => {
      const combined = [...messagesRef.current, ...next].slice(-ASSISTANT_MAX_MESSAGES);
      messagesRef.current = combined;
      persistMessages(combined);
      setMessages(combined);
      try {
        window.dispatchEvent(new CustomEvent(ASSISTANT_CHANGED_EVENT));
      } catch {
        // Ambientes sem CustomEvent: sem sincronização ao vivo, sem quebrar nada.
      }
    },
    [],
  );

  const sendQuestion = useCallback(
    (text: string) => {
      const trimmed = text.trim().slice(0, ASSISTANT_MAX_INPUT_LENGTH);
      if (!trimmed) return;

      counterRef.current += 1;
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-${counterRef.current}-u`,
        role: "user",
        text: trimmed,
        createdAt: new Date().toISOString(),
      };
      appendMessages([userMessage]);

      // Resposta construída a partir da base escrita — nunca inventada.
      const reply = buildAssistantReply(trimmed, FAQ_ENTRIES);
      const advice = isAdviceRequest(trimmed);
      let answerText: string;
      let answerLink: ChatMessage["link"];
      let suggestions: { id: string; question: string }[] = [];

      if (advice) {
        answerText = ADVICE_ANSWER;
        suggestions = findBestMatches(trimmed, FAQ_ENTRIES, 3)
          .map((m) => ({ id: m.entry.id, question: m.entry.question }));
      } else if (reply.kind === "answer") {
        answerText = reply.entry.answer;
        answerLink = reply.entry.link;
        // Relacionadas: "talvez também te interesse" + relatedIds da entrada,
        // até 3 no total, sem repetir a entrada respondida.
        const ids = new Set<string>([reply.entry.id]);
        const related: { id: string; question: string }[] = [];
        for (const m of reply.also) {
          if (!ids.has(m.entry.id)) {
            ids.add(m.entry.id);
            related.push({ id: m.entry.id, question: m.entry.question });
          }
        }
        for (const rid of reply.entry.relatedIds ?? []) {
          if (related.length >= 3) break;
          const entry = FAQ_ENTRIES.find((e) => e.id === rid);
          if (entry && !ids.has(entry.id)) {
            ids.add(entry.id);
            related.push({ id: entry.id, question: entry.question });
          }
        }
        suggestions = related;
      } else {
        answerText = NO_ANSWER_ANSWER;
        suggestions = reply.suggestions
          .map((m) => ({ id: m.entry.id, question: m.entry.question }));
      }

      const reducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const delay = reducedMotion ? 0 : TYPING_DELAY_MS;

      setIsTyping(true);
      const timerId = window.setTimeout(() => {
        timersRef.current = timersRef.current.filter((id) => id !== timerId);
        if (timersRef.current.length === 0) setIsTyping(false);
        counterRef.current += 1;
        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-${counterRef.current}-a`,
          role: "assistant",
          text: answerText,
          ...(answerLink ? { link: answerLink } : {}),
          ...(suggestions.length > 0 ? { suggestions } : {}),
          createdAt: new Date().toISOString(),
        };
        appendMessages([assistantMessage]);
      }, delay);
      timersRef.current.push(timerId);
    },
    [appendMessages],
  );

  const clearConversation = useCallback(() => {
    clearPendingTimers();
    setMessages([]);
    messagesRef.current = [];
    try {
      window.localStorage.removeItem(ASSISTANT_STORAGE_KEY);
    } catch {
      // Storage indisponível: a limpeza em memória já aconteceu.
    }
    try {
      window.dispatchEvent(new CustomEvent(ASSISTANT_CHANGED_EVENT));
    } catch {
      // Sem sincronização ao vivo, sem quebrar nada.
    }
  }, [clearPendingTimers]);

  const initialSuggestions = useMemo(
    () => buildInitialSuggestions(profile?.preferredPathId ?? null),
    [profile?.preferredPathId],
  );

  return {
    messages,
    isTyping,
    sendQuestion,
    clearConversation,
    hasConversation: messages.length > 0,
    initialSuggestions,
    storageUnavailable,
  };
}
