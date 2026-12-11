import { Link } from "react-router-dom";
import type { GlobalProgressSummary } from "../../types";
import { courses } from "../../data/courses";
import { coursePaths } from "../../data/coursePaths";
import { getCourseSlug } from "../../data/routeSlugs";
import "../../styles/Estilo-conta/ContinueCard.css";

type ContinueCardProps = {
  summary: GlobalProgressSummary;
};

/**
 * "Continuar onde ficaste" (Fase 8): mostra o percurso e o módulo
 * sugeridos por `findContinueTarget` (via `useGlobalProgress`), com uma
 * ligação direta para lá. Se não houver nenhum progresso ainda, mostra uma
 * sugestão simpática para começar, sem qualquer tom de comparação.
 */
export function ContinueCard({ summary }: ContinueCardProps) {
  const target = summary.continueTarget;

  if (target === null) {
    return (
      <div className="continue-card continue-card--empty">
        <h2 className="continue-card__title">Continuar onde ficaste</h2>
        <p className="continue-card__text">
          Ainda não começaste nenhum módulo. Escolhe um percurso e dá o primeiro passo — o teu progresso vai
          aparecer aqui.
        </p>
        <Link to="/percursos" className="btn btn--outline btn--sm">
          Ver percursos
        </Link>
      </div>
    );
  }

  const course = courses.find((item) => item.id === target.pathId);
  const coursePath = coursePaths.find((path) => path.courseId === target.pathId);
  const moduleItem = coursePath?.modules.find((item) => item.id === target.moduleId);
  const slug = getCourseSlug(target.pathId) ?? target.pathId;

  if (course === undefined || moduleItem === undefined) {
    return null;
  }

  return (
    <div className="continue-card">
      <h2 className="continue-card__title">Continuar onde ficaste</h2>
      <p className="continue-card__path">{course.title}</p>
      <p className="continue-card__module">
        Módulo {moduleItem.order} · {moduleItem.title}
      </p>
      <Link to={`/percursos/${slug}/${moduleItem.id}`} className="btn btn--primary btn--sm">
        Continuar
      </Link>
    </div>
  );
}
