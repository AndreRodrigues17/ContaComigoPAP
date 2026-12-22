import { Link } from "react-router-dom";
import type { Tool, ToolStatus } from "../../types";
import "../../styles/Estilo-dashboard/ToolsStatusList.css";

type ToolsStatusListProps = {
  tools: Tool[];
  toolsStatus: ToolStatus[];
};

/**
 * Lista dos simuladores no Dashboard (Fase 10): "Já utilizado" ou "Por
 * experimentar" (com base em `contacomigo:tools-used`), com ligação
 * direta a cada um. O estado é sempre texto + ícone, nunca só cor.
 */
export function ToolsStatusList({ tools, toolsStatus }: ToolsStatusListProps) {
  const usedById = new Map(toolsStatus.map((status) => [status.toolId, status.used]));

  return (
    <ul className="tools-status">
      {tools.map((tool) => {
        const used = usedById.get(tool.id) ?? false;
        return (
          <li key={tool.id} className={`tools-status__item ${used ? "tools-status__item--used" : ""}`}>
            <span className="tools-status__state">
              <span className="tools-status__state-icon" aria-hidden="true">
                {used ? "✓" : "○"}
              </span>
              {used ? "Já utilizado" : "Por experimentar"}
            </span>
            <span className="tools-status__title">{tool.title}</span>
            <Link to={`/ferramentas/${tool.id}`} className="row-link tools-status__link">
              Abrir<span className="visually-hidden"> o simulador {tool.title}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
