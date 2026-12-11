import { useState } from "react";
import { useParams } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { ModuleCard } from "../components/ModuleCard";
import { ProgressBar } from "../components/ProgressBar";
import { Button } from "../components/Button";
import { NotFound } from "./NotFound";
import { courses } from "../data/courses";
import { getCoursePath } from "../data/coursePaths";
import { getCourseIdFromSlug } from "../data/routeSlugs";
import { useProgress } from "../hooks/useProgress";
import "../styles/Estilo-paginas/CoursePath.css";

/**
 * Página de um percurso completo (ex.: /percursos/1-ciclo).
 * Mostra o progresso geral e a lista de módulos, cada um com o seu estado.
 */
export function CoursePath() {
  const { pathSlug } = useParams<{ pathSlug: string }>();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const courseId = pathSlug !== undefined ? getCourseIdFromSlug(pathSlug) : undefined;
  const course = courseId !== undefined ? courses.find((item) => item.id === courseId) : undefined;
  const coursePath = courseId !== undefined ? getCoursePath(courseId) : undefined;

  // Hooks têm de correr sempre, mesmo que depois se decida redirecionar.
  const { getModuleStatus, resetProgress } = useProgress(courseId ?? "desconhecido");

  if (course === undefined || coursePath === undefined || courseId === undefined) {
    return <NotFound />;
  }

  // Ciclos escolares: por agora mostram só os anos, à espera da matéria nova.
  if (course.schoolYears !== undefined) {
    return (
      <section className="section course-path" aria-labelledby="percurso-title">
        <div className="container">
          <SectionTitle
            id="percurso-title"
            headingLevel="h1"
            eyebrow={course.level}
            title={course.title}
            description="Escolhe o teu ano de escolaridade."
          />
          <ul className="course-path__years">
            {course.schoolYears.map((year) => (
              <li key={year} className="course-path__year">
                <span className="course-path__year-label">{year}</span>
                <span className="badge badge--soon">Em breve</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  const orderedModules = [...coursePath.modules].sort((a, b) => a.order - b.order);
  const completedCount = orderedModules.filter(
    (moduleItem) => getModuleStatus(moduleItem.id) === "completed",
  ).length;

  const nextModule =
    orderedModules.find((moduleItem) => getModuleStatus(moduleItem.id) !== "completed") ??
    orderedModules[0];

  const handleResetClick = (): void => setShowResetConfirm(true);
  const handleResetCancel = (): void => setShowResetConfirm(false);
  const handleResetConfirm = (): void => {
    resetProgress();
    setShowResetConfirm(false);
  };

  return (
    <section className="section course-path" aria-labelledby="percurso-title">
      <div className="container">
        <SectionTitle
          id="percurso-title"
          headingLevel="h1"
          eyebrow={course.level}
          title={course.title}
          description={course.description}
        />

        <div className="course-path__goals">
          <h2 className="course-path__goals-title">Objetivos deste percurso</h2>
          <ul className="course-path__goals-list">
            {course.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </div>

        <div className="course-path__progress">
          <ProgressBar
            value={completedCount}
            max={orderedModules.length}
            label="Progresso geral do percurso"
            displayText={`${completedCount} de ${orderedModules.length} módulos concluídos`}
          />
        </div>

        <div className="course-path__actions">
          {nextModule !== undefined && (
            <Button to={`/percursos/${pathSlug}/${nextModule.id}`} size="lg">
              {completedCount === 0 ? "Começar" : "Continuar"}
            </Button>
          )}
        </div>

        <div className="course-path__grid">
          {orderedModules.map((moduleItem) => (
            <ModuleCard
              key={moduleItem.id}
              module={moduleItem}
              status={getModuleStatus(moduleItem.id)}
              to={`/percursos/${pathSlug}/${moduleItem.id}`}
            />
          ))}
        </div>

        <div className="course-path__reset">
          {!showResetConfirm ? (
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleResetClick}>
              Reiniciar progresso
            </button>
          ) : (
            <div className="course-path__reset-confirm" role="alertdialog" aria-label="Confirmar reinício do progresso">
              <p>Tens a certeza? Isto apaga o progresso de todos os módulos deste percurso.</p>
              <div className="course-path__reset-buttons">
                <button type="button" className="btn btn--outline btn--sm" onClick={handleResetCancel}>
                  Cancelar
                </button>
                <button type="button" className="btn btn--primary btn--sm" onClick={handleResetConfirm}>
                  Sim, reiniciar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
