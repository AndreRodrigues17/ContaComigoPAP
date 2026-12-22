import { Link } from "react-router-dom";
import type { Course } from "../types";
import { getCourseSlug } from "../data/routeSlugs";
import "../styles/Estilo-cartoes-cursos/CourseCard.css";

type CourseCardProps = {
  course: Course;
  /** h2 quando o degrau vem logo a seguir ao título da página. */
  headingLevel?: "h2" | "h3";
};

/**
 * Degrau da escada de percursos: cada percurso tem a cor de uma moeda ou
 * nota de euro e sobe um degrau com a idade (`data-tone`, de 1 a 5).
 * Quando o percurso está disponível, o degrau inteiro liga à sua página;
 * a etiqueta de estado só aparece quando ainda não está ("Em breve").
 */
export function CourseCard({ course, headingLevel = "h3" }: CourseCardProps) {
  const Heading = headingLevel;
  const isComingSoon = course.status === "coming-soon";
  const slug = getCourseSlug(course.id);
  const href = `/percursos/${slug ?? course.id}`;

  return (
    <article className="course-card" data-tone={course.order} aria-labelledby={`course-${course.id}`}>
      <Heading className="course-card__title" id={`course-${course.id}`}>
        {course.title}
      </Heading>
      <p className="course-card__level">{course.level}</p>
      <p className="course-card__description">{course.description}</p>
      {isComingSoon ? (
        <span className="course-card__action">Em breve</span>
      ) : (
        <Link
          to={href}
          className="course-card__action course-card__link"
          aria-label={`Começar percurso ${course.title}`}
        >
          Começar
        </Link>
      )}
    </article>
  );
}
