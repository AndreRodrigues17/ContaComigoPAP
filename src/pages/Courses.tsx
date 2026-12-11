import { SectionTitle } from "../components/SectionTitle";
import { CourseCard } from "../components/CourseCard";
import { pathGroups } from "../data/pathGroups";
import "../styles/Estilo-paginas/Courses.css";

/**
 * Página Percursos: lista os cinco percursos a partir dos dados tipados.
 */
export function Courses() {
  const orderedCourses = [...pathGroups].sort((a, b) => a.order - b.order);

  return (
    <section className="section" aria-labelledby="percursos-page-title">
      <div className="container">
        <SectionTitle
          id="percursos-page-title"
          headingLevel="h1"
          eyebrow="Percursos"
          title="Escolhe o teu percurso"
          description="Cada percurso foi pensado para uma idade e um nível de conhecimento. Encontra o teu e começa a aprender ao teu ritmo."
        />
        <div className="courses-grid">
          {orderedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <p className="page-note">
          Os cinco percursos já estão disponíveis, do 1.º Ciclo aos Adultos —
          escolhe o que corresponde à tua fase da vida e começa quando
          quiseres.
        </p>
      </div>
    </section>
  );
}
