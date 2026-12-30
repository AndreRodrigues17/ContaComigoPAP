/**
 * Janela da conversa do Assistente (Fase 11): lista de mensagens com
 * scroll interno (role="log" + aria-live="polite"), saudação fixa no
 * topo, indicador "a escrever" e pastilhas de sugestão. Faz
 * auto-scroll para a mensagem mais recente.
 */
import { Fragment, useEffect, useRef } from "react";
import type { ChatMessage } from "../../types";
import { ChatMessageBubble } from "./ChatMessageBubble";
import { SuggestionChips } from "./SuggestionChips";
import type { AssistantSuggestion } from "./SuggestionChips";
import "../../styles/Estilo-assistente/Conversa.css";

type ChatWindowProps = {
  messages: ChatMessage[];
  isTyping: boolean;
  onPickSuggestion: (question: string) => void;
  /** Sugestões iniciais (populares / do percurso preferido). */
  initialSuggestions: AssistantSuggestion[];
};

/** Saudação fixa — apresentada sempre, mas nunca guardada na conversa. */
const WELCOME: ChatMessage = {
  id: "assistente-boas-vindas",
  role: "assistant",
  text: "Olá! Sou o assistente do ContaComigo. Conheço as aulas, os simuladores e as páginas do site. Pergunta-me o que quiseres sobre dinheiro ou sobre como usar o site.",
  createdAt: "",
};

export function ChatWindow({ messages, isTyping, onPickSuggestion, initialSuggestions }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll para o fim (instantâneo: respeita quem prefere menos
  // movimento) e ajuste da página para que o fim da conversa — a
  // resposta mais recente e o campo de escrita — fique visível, mesmo
  // quando o cartão ultrapassa a altura do ecrã.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    // Sem conversa não há nada para mostrar em baixo: a página abre no título.
    if (messages.length === 0 && !isTyping) return;
    el.closest(".assistente__card")?.scrollIntoView({ block: "end", behavior: "auto" });
  }, [messages, isTyping]);

  const lastAssistantIndex = (() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i].role === "assistant") return i;
    }
    return -1;
  })();

  return (
    <div className="conversa">
      <div className="conversa__scroll" ref={scrollRef} role="log" aria-live="polite" aria-label="Conversa com o assistente">
        <ChatMessageBubble role={WELCOME.role} text={WELCOME.text} />
        {messages.map((message, index) => (
          <Fragment key={message.id}>
            <ChatMessageBubble role={message.role} text={message.text} link={message.link} />
            {message.role === "assistant" &&
              index === lastAssistantIndex &&
              message.suggestions !== undefined &&
              message.suggestions.length > 0 && (
                <SuggestionChips
                  suggestions={message.suggestions}
                  onPick={onPickSuggestion}
                  label="Podes perguntar também"
                />
              )}
          </Fragment>
        ))}
        {isTyping && (
          <div className="conversa__linha conversa__linha--assistente">
            <div className="conversa__balao conversa__balao--assistente conversa__balao--escrever">
              <span className="conversa__etiqueta">Assistente</span>
              <p className="conversa__texto">
                A escrever<span className="conversa__pontos" aria-hidden="true">···</span>
                <span className="visually-hidden">Assistente está a preparar a resposta</span>
              </p>
            </div>
          </div>
        )}
        {messages.length === 0 && !isTyping && (
          <SuggestionChips
            suggestions={initialSuggestions}
            onPick={onPickSuggestion}
            label="Perguntas para começar"
          />
        )}
      </div>
    </div>
  );
}
