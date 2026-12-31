import { Link } from "react-router-dom";
import type { Module, ModuleStatus } from "../types";
import "../styles/Estilo-cartoes-modulos/ModuleCard.css";

type ModuleCardProps = {
  module: Module;
  status: ModuleStatus;
  /** Ligação para a página do módulo (ex.: /percursos/1-ciclo/o-que-e-o-dinheiro). */
  to: string;
  /** Nível do título da aula (h3 por omissão; h4 quando a lista está dentro de um bloco com título). */
  headingLevel?: "h3" | "h4";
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
  completed: "Rever aula",
};

/**
 * Linha de uma aula do percurso, com número, título, descrição e estado.
 * Vive dentro de uma lista `.ledger`; a linha inteira liga à aula.
 * O estado não usa só a cor: o texto do badge também comunica a diferença.
 */
export function ModuleCard({ module, status, to, headingLevel = "h3" }: ModuleCardProps) {
  const Heading = headingLevel;
  return (
    <article className={`module-card module-card--${status}`} aria-labelledby={`module-${module.id}`}>
      <span className="module-card__order" aria-hidden="true">
        {module.order}
      </span>
      <div className="module-card__body">
        <Heading className="module-card__title" id={`module-${module.id}`}>
          {module.title}
        </Heading>
        <p className="module-card__description">{module.description}</p>
      </div>
      <span className={`badge module-card__status ${STATUS_BADGE_CLASS[status]}`}>
        {status === "completed" && <span aria-hidden="true">✓</span>}
        {STATUS_LABEL[status]}
      </span>
      <Link
        to={to}
        className="row-link module-card__link"
        aria-label={`${STATUS_BUTTON_LABEL[status]}: ${module.title}`}
      >
        {STATUS_BUTTON_LABEL[status]}
      </Link>
    </article>
  );
}
