import { Link } from "react-router-dom";
import type { Module, ModuleStatus } from "../types";
import "../styles/Estilo-cartoes-modulos/ModuleCard.css";

type ModuleCardProps = {
  module: Module;
  status: ModuleStatus;
  /** Ligação para a página do módulo (ex.: /percursos/1-ciclo/o-que-e-o-dinheiro). */
  to: string;
};

const STATUS_LABEL: Record<ModuleStatus, string> = {
  "not-started": "Por começar",
  "in-progress": "Em curso",
  completed: "Concluído",
};

const STATUS_BADGE_CLASS: Record<ModuleStatus, string> = {
  "not-started": "badge--soon",
  "in-progress": "badge--progress",
  completed: "badge--available",
};

const STATUS_BUTTON_LABEL: Record<ModuleStatus, string> = {
  "not-started": "Começar",
  "in-progress": "Continuar",
  completed: "Rever módulo",
};

/**
 * Cartão de um módulo do percurso, com número, título, descrição e estado.
 * O estado não usa só a cor: o texto do badge também comunica a diferença.
 */
export function ModuleCard({ module, status, to }: ModuleCardProps) {
  return (
    <article className="module-card" aria-labelledby={`module-${module.id}`}>
      <div className="module-card__top">
        <span className="module-card__order" aria-hidden="true">
          {module.order}
        </span>
        <span className={`badge ${STATUS_BADGE_CLASS[status]}`}>
          {status === "completed" && (
            <span aria-hidden="true">✓</span>
          )}
          {STATUS_LABEL[status]}
        </span>
      </div>
      <h3 className="module-card__title" id={`module-${module.id}`}>
        {module.title}
      </h3>
      <p className="module-card__description">{module.description}</p>
      <div className="module-card__footer">
        <Link
          to={to}
          className="btn btn--outline btn--sm module-card__button"
          aria-label={`${STATUS_BUTTON_LABEL[status]}: ${module.title}`}
        >
          {STATUS_BUTTON_LABEL[status]}
        </Link>
      </div>
    </article>
  );
}
