import { Link } from "react-router-dom";
import type { Tool } from "../types";
import { ToolIcon } from "./tools/ToolIcon";
import "../styles/Estilo-cartoes-ferramentas/ToolCard.css";

type ToolCardProps = {
  tool: Tool;
  /** h2 quando a linha vem logo a seguir ao título da página. */
  headingLevel?: "h2" | "h3";
};

/**
 * Linha de uma ferramenta prática, dentro de uma lista `.ledger`.
 * Quando disponível, a linha inteira liga à página do simulador
 * (`/ferramentas/:id`); o estado só aparece quando ainda não está ("Em breve").
 */
export function ToolCard({ tool, headingLevel = "h3" }: ToolCardProps) {
  const isComingSoon = tool.status === "coming-soon";
  const Heading = headingLevel;

  return (
    <article className="tool-card" aria-labelledby={`tool-${tool.id}`}>
      <span className="tool-card__icon">
        <ToolIcon toolId={tool.id} />
      </span>
      <div className="tool-card__body">
        <Heading className="tool-card__title" id={`tool-${tool.id}`}>
          {tool.title}
        </Heading>
        <p className="tool-card__description">{tool.description}</p>
        <p className="tool-card__level">{tool.recommendedLevel}</p>
      </div>
      {isComingSoon ? (
        <span className="badge badge--soon">Em breve</span>
      ) : (
        <Link to={`/ferramentas/${tool.id}`} className="row-link" aria-label={`Abrir ${tool.title}`}>
          Abrir
        </Link>
      )}
    </article>
  );
}
