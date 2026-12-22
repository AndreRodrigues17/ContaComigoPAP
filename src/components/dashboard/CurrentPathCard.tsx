import { Link } from "react-router-dom";
import type { Course, PathProgressSummary } from "../../types";
import { coursePaths } from "../../data/coursePaths";
import { getCourseSlug } from "../../data/routeSlugs";
import { useProgress } from "../../hooks/useProgress";
import { ProgressBar } from "../ProgressBar";
import { Button } from "../Button";
import { getPathTone } from "../../utils/pathTone";
import "../../styles/Estilo-dashboard/CurrentPathCard.css";

type CurrentPathCardProps = {
  course: Course;
  summary: PathProgressSummary;
};

/** Estado de um módulo: texto + ícone (nunca só cor). */
const MODULE_STATE = {
  completed: { label: "Concluído", icon: "✓" },
  "in-progress": { label: "Em curso", icon: "◐" },
  "not-started": { label: "Por começar", icon: "○" },
} as const;

/**
 * Cartão em destaque do percurso atual (Fase 10): barra de progresso e
 * lista dos módulos com o estado de cada um. Reutiliza `useProgress` para
 * o estado dos módulos (mesma lógica das páginas de percurso) — sem
 * duplicar nada. O CTA leva ao módulo ativo (ou à página do percurso).
 */
export function CurrentPathCard({ course, summary }: CurrentPathCardProps) {
  const coursePath = coursePaths.find((candidate) => candidate.courseId === course.id);
  const { getModuleStatus } = useProgress(course.id);
  const slug = getCourseSlug(course.id) ?? course.id;

  if (coursePath === undefined) return null;

  const orderedModules = [...coursePath.modules].sort((a, b) => a.order - b.order);
  const lastActive = summary.lastActiveModuleId;
  const isActiveCompleted = lastActive !== null && getModuleStatus(lastActive) === "completed";
  const continueModuleId =
    lastActive !== null && !isActiveCompleted ? lastActive : orderedModules.find((moduleItem) => getModuleStatus(moduleItem.id) !== "completed")?.id ?? orderedModules[0]?.id;
  const href = continueModuleId !== undefined ? `/percursos/${slug}/${continueModuleId}` : `/percursos/${slug}`;
  const ctaLabel = isActiveCompleted || summary.status !== "completed" ? "Continuar onde ficaste" : "Rever o percurso";

  return (
    <article className={`current-path current-path--${summary.status}`} data-tone={getPathTone(course.id)} aria-labelledby="current-path-title">
      <div className="current-path__top">
        <div>
          <h3 className="current-path__title" id="current-path-title">
            {course.title}
          </h3>
        </div>
        <p className={`current-path__state current-path__state--${summary.status}`}>
          <span aria-hidden="true">{MODULE_STATE[summary.status].icon}</span> {MODULE_STATE[summary.status].label}
        </p>
      </div>

      <ProgressBar
        value={summary.completedModules}
        max={summary.totalModules}
        label={`Progresso do percurso ${course.title}`}
        displayText={`${summary.completedModules} de ${summary.totalModules} aulas concluídas`}
      />

      <ol className="current-path__modules">
        {orderedModules.map((moduleItem) => {
          const state = getModuleStatus(moduleItem.id);
          return (
            <li key={moduleItem.id} className={`current-path__module current-path__module--${state}`}>
              <span className="current-path__module-icon" aria-hidden="true">
                {MODULE_STATE[state].icon}
              </span>
              <span className="current-path__module-title">{moduleItem.title}</span>
              <span className="visually-hidden"> — {MODULE_STATE[state].label}</span>
            </li>
          );
        })}
      </ol>

      <Button to={href} size="sm">
        {ctaLabel}
      </Button>

      <Link to={`/percursos/${slug}`} className="current-path__link">
        Ver página do percurso →
      </Link>
    </article>
  );
}
