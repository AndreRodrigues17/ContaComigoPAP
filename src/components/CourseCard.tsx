import { Link } from "react-router-dom";
import type { Course } from "../types";
import { getCourseSlug } from "../data/routeSlugs";
import "../styles/Estilo-cartoes-cursos/CourseCard.css";

type CourseCardProps = {
  course: Course;
};

/**
 * Cartão de um percurso de aprendizagem.
 * Recebe os dados por props e mostra o estado ("Em breve" / "Disponível").
 * Quando o percurso está disponível, o cartão liga à sua página.
 */
export function CourseCard({ course }: CourseCardProps) {
  const isComingSoon = course.status === "coming-soon";
  const slug = getCourseSlug(course.id);
  const href = `/percursos/${slug ?? course.id}`;

  return (
    <article className="course-card" aria-labelledby={`course-${course.id}`}>
      <div className="course-card__top">
        <span className="course-card__order" aria-hidden="true">
          {course.order}
        </span>
        <span
          className={`badge ${
            isComingSoon ? "badge--soon" : "badge--available"
          }`}
        >
          {isComingSoon ? "Em breve" : "Disponível"}
        </span>
      </div>
      <p className="course-card__level">{course.level}</p>
      <h3 className="course-card__title" id={`course-${course.id}`}>
        {course.title}
      </h3>
      <p className="course-card__description">{course.description}</p>
      <div className="course-card__footer">
        {isComingSoon ? (
          <button
            type="button"
            className="btn btn--outline btn--sm course-card__button"
            disabled
            aria-label={`Percurso ${course.title} disponível em breve`}
          >
            Em breve
          </button>
        ) : (
          <Link
            to={href}
            className="btn btn--outline btn--sm course-card__button"
            aria-label={`Começar percurso ${course.title}`}
          >
            Começar
          </Link>
        )}
      </div>
    </article>
  );
}
