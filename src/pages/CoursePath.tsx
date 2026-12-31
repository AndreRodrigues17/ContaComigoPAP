import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { ModuleCard } from "../components/ModuleCard";
import { PathLevels } from "../components/PathLevels";
import { ProgressBar } from "../components/ProgressBar";
import { Button } from "../components/Button";
import { NotFound } from "./NotFound";
import { courses } from "../data/courses";
import { getCoursePath, getPathTotal } from "../data/coursePaths";
import { getPathGroup } from "../data/pathGroups";
import { getCourseIdFromSlug, getCourseSlug } from "../data/routeSlugs";
import { useProgress } from "../hooks/useProgress";
import { PageTitle } from "../components/PageTitle";
import { getPathTone } from "../utils/pathTone";
import "../styles/Estilo-paginas/CoursePath.css";

/**
 * Página de um percurso (ex.: /percursos/3-ano): progresso geral e lista de
 * aulas, cada uma com o seu estado. Num ciclo (ex.: /percursos/1-ciclo)
 * mostra antes a escolha do ano.
 */
export function CoursePath() {
  const { pathSlug } = useParams<{ pathSlug: string }>();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const courseId = pathSlug !== undefined ? getCourseIdFromSlug(pathSlug) : undefined;
  const course = courseId !== undefined ? courses.find((item) => item.id === courseId) : undefined;
  const coursePath = courseId !== undefined ? getCoursePath(courseId) : undefined;

  // Hooks têm de correr sempre, mesmo que depois se decida redirecionar.
  const { getModuleStatus, resetProgress } = useProgress(courseId ?? "desconhecido");

  // Ciclos escolares: mostram os anos. Os anos com aulas ligam ao seu percurso.
  const group = courseId !== undefined ? getPathGroup(courseId) : undefined;
  if (group?.schoolYears !== undefined) {
    return (
      <section className="course-path" data-tone={group.order} aria-labelledby="percurso-title">
        <PageTitle title={group.title} />
        <div className="course-path__band">
          <div className="container">
            <SectionTitle
              id="percurso-title"
              headingLevel="h1"
              eyebrow={group.level}
              title={group.title}
              description="Escolhe o teu ano de escolaridade."
            />
          </div>
        </div>
        <div className="container">
          <ul className="ledger course-path__years">
            {group.schoolYears.map((year) => {
              const yearSlug = year.courseId !== undefined ? getCourseSlug(year.courseId) : undefined;
              return (
                <li key={year.label}>
                  {yearSlug !== undefined ? (
                    <Link to={`/percursos/${yearSlug}`} className="course-path__year course-path__year--link">
                      <span className="course-path__year-label">{year.label}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <div className="course-path__year">
                      <span className="course-path__year-label">{year.label}</span>
                      <span className="badge badge--soon">Em breve</span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    );
  }

  if (course === undefined || coursePath === undefined || courseId === undefined) {
    return <NotFound />;
  }

  const orderedModules = [...coursePath.modules].sort((a, b) => a.order - b.order);
  const completedCount = orderedModules.filter(
    (moduleItem) => getModuleStatus(moduleItem.id) === "completed",
  ).length;

  const totalCount = getPathTotal(coursePath);
  const hasLevels = coursePath.levels !== undefined;

  // Num percurso por níveis, só se oferece "Continuar" para uma aula por fazer:
  // se as escritas estão todas feitas mas faltam outras, avisa-se que vêm aí.
  const firstToDo = orderedModules.find((moduleItem) => getModuleStatus(moduleItem.id) !== "completed");
  const nextModule = hasLevels && completedCount < totalCount ? firstToDo : (firstToDo ?? orderedModules[0]);
  const waitingForNewLessons = hasLevels && orderedModules.length > 0 && firstToDo === undefined && completedCount < totalCount;

  const handleResetClick = (): void => setShowResetConfirm(true);
  const handleResetCancel = (): void => setShowResetConfirm(false);
  const handleResetConfirm = (): void => {
    resetProgress();
    setShowResetConfirm(false);
  };

  return (
    <section className="course-path" data-tone={getPathTone(courseId)} aria-labelledby="percurso-title">
      <PageTitle title={course.title} />
      <div className="course-path__band">
        <div className="container">
          <SectionTitle
            id="percurso-title"
            headingLevel="h1"
            eyebrow={course.level}
            title={course.title}
            description={course.description}
          />
        </div>
      </div>

      <div className="container course-path__layout">
        <div className="course-path__aside">
          <div className="course-path__progress">
            <ProgressBar
              value={completedCount}
              max={totalCount}
              label="Progresso do percurso"
              displayText={`${completedCount} de ${totalCount} aulas concluídas`}
            />
          </div>

          <div className="course-path__actions">
            {nextModule !== undefined && (
              <Button to={`/percursos/${pathSlug}/${nextModule.id}`} size="lg">
                {completedCount === 0 ? "Começar o percurso" : "Continuar o percurso"}
              </Button>
            )}
            {waitingForNewLessons && <p className="course-path__soon-note">As próximas aulas estão em breve.</p>}
          </div>

          <div className="course-path__goals">
            <h2 className="course-path__goals-title">Objetivos deste percurso</h2>
            <ul className="course-path__goals-list">
              {course.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="course-path__modules">
          {coursePath.levels !== undefined ? (
            <PathLevels
              levels={coursePath.levels}
              modules={orderedModules}
              getModuleStatus={getModuleStatus}
              pathSlug={pathSlug ?? ""}
              nextModuleId={firstToDo?.id}
            />
          ) : (
            <div className="ledger">
              {orderedModules.map((moduleItem) => (
                <ModuleCard
                  key={moduleItem.id}
                  module={moduleItem}
                  status={getModuleStatus(moduleItem.id)}
                  to={`/percursos/${pathSlug}/${moduleItem.id}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="course-path__reset">
          {!showResetConfirm ? (
            <button type="button" className="btn btn--ghost btn--sm" onClick={handleResetClick}>
              Apagar progresso
            </button>
          ) : (
            <div className="course-path__reset-confirm" role="alertdialog" aria-label="Confirmar que queres apagar o progresso">
              <p>O progresso de todas as aulas deste percurso vai ser apagado e não dá para recuperar.</p>
              <div className="course-path__reset-buttons">
                <button type="button" className="btn btn--outline btn--sm" onClick={handleResetCancel}>
                  Cancelar
                </button>
                <button type="button" className="btn btn--primary btn--sm" onClick={handleResetConfirm}>
                  Apagar progresso
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
