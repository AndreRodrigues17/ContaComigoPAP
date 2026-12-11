/**
 * Bolha de mensagem do Assistente (Fase 11). Utilizador e assistente
 * distinguem-se por posição, forma e etiqueta visível — nunca só pela
 * cor. O texto é sempre texto simples (o React escapa-o; aqui não há
 * HTML) e as ligações usam o router.
 */
import { Link } from "react-router-dom";
import type { ChatMessage } from "../../types";
import "../../styles/Estilo-assistente/Conversa.css";

type ChatMessageBubbleProps = {
  role: ChatMessage["role"];
  text: string;
  link?: ChatMessage["link"];
};

export function ChatMessageBubble({ role, text, link }: ChatMessageBubbleProps) {
  const isUser = role === "user";
  return (
    <div
      className={
        isUser
          ? "conversa__linha conversa__linha--utilizador"
          : "conversa__linha conversa__linha--assistente"
      }
    >
      {isUser ? (
        <span className="conversa__avatar conversa__avatar--utilizador" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <circle cx="12" cy="7" r="4" />
            <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
          </svg>
        </span>
      ) : (
        <span className="conversa__avatar conversa__avatar--assistente" aria-hidden="true">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="7" width="16" height="12" rx="3" />
            <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
            <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
            <path d="M12 7V4" />
            <circle cx="12" cy="3" r="1" fill="currentColor" stroke="none" />
          </svg>
        </span>
      )}
      <div
        className={
          isUser ? "conversa__balao conversa__balao--utilizador" : "conversa__balao conversa__balao--assistente"
        }
      >
        <span className="conversa__etiqueta">{isUser ? "Tu" : "Assistente"}</span>
        <p className="conversa__texto">{text}</p>
        {link && (
          <Link className="conversa__ligacao" to={link.to}>
            {link.label}
            <span aria-hidden="true"> →</span>
          </Link>
        )}
      </div>
    </div>
  );
}
