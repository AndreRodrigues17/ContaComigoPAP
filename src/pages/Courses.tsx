import { SectionTitle } from "../components/SectionTitle";
import { CourseCard } from "../components/CourseCard";
import { pathGroups } from "../data/pathGroups";
import { PageTitle } from "../components/PageTitle";
import "../styles/Estilo-paginas/Courses.css";

/**
 * Página Percursos: lista os cinco percursos a partir dos dados tipados.
 */
export function Courses() {
  const orderedCourses = [...pathGroups].sort((a, b) => a.order - b.order);

  return (
    <section className="section" aria-labelledby="percursos-page-title">
      <PageTitle title="Percursos" />
      <div className="container">
        <SectionTitle
          id="percursos-page-title"
          headingLevel="h1"
          eyebrow="Percursos"
          title="Escolhe o teu percurso"
          description="Há um para cada ano, do 3.º ao 12.º, e um para adultos. Se quiseres rever, começa num ano anterior."
        />
        <div className="path-stairs">
          {orderedCourses.map((course) => (
            <CourseCard key={course.id} course={course} headingLevel="h2" />
          ))}
        </div>
      </div>
    </section>
  );
}
