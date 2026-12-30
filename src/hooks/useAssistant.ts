/**
 * Hook do Assistente ContaComigo (Fase 11).
 *
 * Gere a conversa: mensagens em memória + persistência opcional e
 * error-safe em `localStorage` (chave `contacomigo:assistant`, máximo de
 * 30 mensagens). Se o storage estiver indisponível ou os dados guardados
 * estiverem corrompidos, a conversa funciona só em memória, sem erros.
 *
 * As respostas vêm de `src/utils/assistant/answer.ts`, que procura no que
 * está escrito no site: não há modelo de IA nem pedidos ao servidor. O texto
 * do utilizador é tratado como texto simples (o React escapa-o); aqui não há
 * HTML em lado nenhum.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FAQ_ENTRIES } from "../data/faq";
import type { ChatMessage } from "../types";
import { PROGRESS_CHANGED_EVENT } from "../utils/progressStorage";
import { ACHIEVEMENTS_CHANGED_EVENT } from "../utils/achievementsStorage";
import { TOOLS_USED_CHANGED_EVENT } from "../utils/toolsUsed";
import { answerMessage } from "../utils/assistant/answer";
import { prepareSearch } from "../utils/assistant/search";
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

/** Confirma, de forma defensiva, que os dados lidos são uma conversa válida. */
function isValidChatMessages(value: unknown): value is ChatMessage[] {
  if (!Array.isArray(value) || value.length > ASSISTANT_MAX_MESSAGES) return false;
  return value.every((m) => {
    if (typeof m !== "object" || m === null) return false;
    const c = m as Record<string, unknown>;
    if (typeof c.id !== "string") return false;
    if (c.role !== "user" && c.role !== "assistant") return false;
    if (typeof c.text !== "string" || typeof c.createdAt !== "string") return false;
    if (c.topic !== undefined && typeof c.topic !== "string") return false;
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
  const preferredPathId = profile?.preferredPathId ?? null;
  // Lê o storage uma única vez, na inicialização preguiçosa do estado.
  const [initialLoad] = useState(readStoredMessages);
  const [messages, setMessages] = useState<ChatMessage[]>(initialLoad.messages);
  const [storageUnavailable, setStorageUnavailable] = useState(initialLoad.storageIssue);
  const [isTyping, setIsTyping] = useState(false);
  // Espelho em ref: permite calcular o estado seguinte sem efeitos
  // secundários dentro do updater (que o StrictMode pode invocar 2×).
  const messagesRef = useRef<ChatMessage[]>(initialLoad.messages);
  // Pausa antes da resposta, cancelada ao limpar a conversa ou sair da página.
  const timerRef = useRef<number | undefined>(undefined);
  const counterRef = useRef(0);

  const cancelPending = useCallback((): void => {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
  }, []);

  const stopAnswering = useCallback((): void => {
    cancelPending();
    setIsTyping(false);
  }, [cancelPending]);

  useEffect(() => cancelPending, [cancelPending]);

  // Depois de a página aparecer, e não durante.
  useEffect(() => {
    const timer = window.setTimeout(prepareSearch, 200);
    return () => window.clearTimeout(timer);
  }, []);

  const refreshFromStorage = useCallback(() => {
    const stored = readStoredMessages();
    if (stored.storageIssue) {
      // Não dá para ler o storage: a conversa continua só em memória.
      setStorageUnavailable(true);
      return;
    }
    // A conversa é a mesma (mudaram outros dados): a resposta em curso continua.
    if (stored.messages.at(-1)?.id === messagesRef.current.at(-1)?.id) return;
    messagesRef.current = stored.messages;
    setMessages(stored.messages);
    setStorageUnavailable(stored.storageIssue);
    stopAnswering();
  }, [stopAnswering]);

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
      // Uma pergunta de cada vez.
      if (!trimmed || timerRef.current !== undefined) return;
      const previous = messagesRef.current;

      counterRef.current += 1;
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-${counterRef.current}-u`,
        role: "user",
        text: trimmed,
        createdAt: new Date().toISOString(),
      };
      appendMessages([userMessage]);

      const answer = answerMessage(trimmed, previous, preferredPathId);
      const reducedMotion =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setIsTyping(true);
      timerRef.current = window.setTimeout(
        () => {
          stopAnswering();
          counterRef.current += 1;
          appendMessages([
            {
              ...answer,
              id: `msg-${Date.now()}-${counterRef.current}-a`,
              role: "assistant",
              createdAt: new Date().toISOString(),
            },
          ]);
        },
        reducedMotion ? 0 : TYPING_DELAY_MS,
      );
    },
    [appendMessages, preferredPathId, stopAnswering],
  );

  const clearConversation = useCallback(() => {
    stopAnswering();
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
  }, [stopAnswering]);

  const initialSuggestions = useMemo(
    () => buildInitialSuggestions(preferredPathId),
    [preferredPathId],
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
