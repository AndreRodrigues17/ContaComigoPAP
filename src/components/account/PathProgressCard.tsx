import { Link } from "react-router-dom";
import type { Course, PathProgressSummary } from "../../types";
import { ProgressBar } from "../ProgressBar";
import { getCourseSlug } from "../../data/routeSlugs";
import { getPathTone } from "../../utils/pathTone";
import "../../styles/Estilo-conta/PathProgressCard.css";

type PathProgressCardProps = {
  course: Course;
  summary: PathProgressSummary;
};

const STATUS_LABEL: Record<PathProgressSummary["status"], string> = {
  "not-started": "Por começar",
  "in-progress": "Em curso",
  completed: "Concluído",
};

// O estado nunca depende só da cor: cada badge junta sempre um ícone (texto, aria-hidden) ao rótulo.
const STATUS_ICON: Record<PathProgressSummary["status"], string> = {
  "not-started": "○",
  "in-progress": "◐",
  completed: "✓",
};

const STATUS_BADGE_CLASS: Record<PathProgressSummary["status"], string> = {
  "not-started": "badge--soon",
  "in-progress": "badge--progress",
  completed: "badge--available",
};

/** Cartão de progresso de um percurso na página Conta (Fase 8). */
export function PathProgressCard({ course, summary }: PathProgressCardProps) {
  const slug = getCourseSlug(course.id) ?? course.id;

  return (
    <article className="path-progress-card" data-tone={getPathTone(course.id)} aria-labelledby={`path-progress-${course.id}`}>
      <div className="path-progress-card__top">
        <h3 className="path-progress-card__title" id={`path-progress-${course.id}`}>
          {course.title}
        </h3>
        <span className={`badge ${STATUS_BADGE_CLASS[summary.status]}`}>
          <span aria-hidden="true">{STATUS_ICON[summary.status]}</span>
          {STATUS_LABEL[summary.status]}
        </span>
      </div>
      <ProgressBar
        value={summary.completedModules}
        max={summary.totalModules}
        label={`Progresso do percurso ${course.title}`}
        displayText={`${summary.completedModules} de ${summary.totalModules} aulas`}
      />
      <Link to={`/percursos/${slug}`} className="row-link path-progress-card__link">
        Ver percurso
        <span className="visually-hidden"> {course.title}</span>
      </Link>
    </article>
  );
}
