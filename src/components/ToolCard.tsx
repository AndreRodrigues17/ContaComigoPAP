import { Link } from "react-router-dom";
import type { Tool } from "../types";
import "../styles/Estilo-cartoes-ferramentas/ToolCard.css";

type ToolCardProps = {
  tool: Tool;
};

/**
 * Cartão de uma ferramenta prática.
 * Recebe os dados por props e mostra o estado ("Em breve" / "Disponível").
 * Quando disponível, liga à página do simulador (`/ferramentas/:id`).
 */
export function ToolCard({ tool }: ToolCardProps) {
  const isComingSoon = tool.status === "coming-soon";

  return (
    <article className="tool-card" aria-labelledby={`tool-${tool.id}`}>
      <div className="tool-card__top">
        <span className="tool-card__icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01" />
          </svg>
        </span>
        <span
          className={`badge ${isComingSoon ? "badge--soon" : "badge--available"}`}
        >
          {isComingSoon ? "Em breve" : "Disponível"}
        </span>
      </div>
      <h3 className="tool-card__title" id={`tool-${tool.id}`}>
        {tool.title}
      </h3>
      <p className="tool-card__description">{tool.description}</p>
      <p className="tool-card__level">{tool.recommendedLevel}</p>
      <div className="tool-card__footer">
        {isComingSoon ? (
          <button
            type="button"
            className="btn btn--outline btn--sm tool-card__button"
            disabled
            aria-label={`Ferramenta ${tool.title} disponível em breve`}
          >
            Em breve
          </button>
        ) : (
          <Link
            to={`/ferramentas/${tool.id}`}
            className="btn btn--outline btn--sm tool-card__button"
            aria-label={`Abrir ${tool.title}`}
          >
            Abrir
          </Link>
        )}
      </div>
    </article>
  );
}
