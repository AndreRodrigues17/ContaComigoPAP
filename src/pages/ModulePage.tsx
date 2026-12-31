import { Link, useParams } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { ExampleCard } from "../components/ExampleCard";
import { LessonBlock } from "../components/LessonBlock";
import { ActivityCard } from "../components/ActivityCard";
import { QuestionCard } from "../components/QuestionCard";
import { ModuleSummary } from "../components/ModuleSummary";
import { ModuleNavigation } from "../components/ModuleNavigation";
import { ProgressBar } from "../components/ProgressBar";
import { LevelTest, PASS_PERCENT } from "../components/LevelTest";
import { NotFound } from "./NotFound";
import { courses } from "../data/courses";
import { tools } from "../data/tools";
import { getCoursePath, getPathTotal } from "../data/coursePaths";
import { getCourseIdFromSlug } from "../data/routeSlugs";
import { useProgress } from "../hooks/useProgress";
import { PageTitle } from "../components/PageTitle";
import { getPathTone } from "../utils/pathTone";
import "../styles/Estilo-paginas/ModulePage.css";

/**
 * Página de um módulo (ex.: /percursos/1-ciclo/o-que-e-o-dinheiro).
 * Segue o fluxo: Aprender → Exemplos → Praticar → Perguntas → Resumo → Concluir.
 * Um teste de fim de nível mostra só o cabeçalho e o teste.
 */
export function ModulePage() {
  const { pathSlug, moduleId } = useParams<{ pathSlug: string; moduleId: string }>();

  const courseId = pathSlug !== undefined ? getCourseIdFromSlug(pathSlug) : undefined;
  const course = courseId !== undefined ? courses.find((item) => item.id === courseId) : undefined;
  const coursePath = courseId !== undefined ? getCoursePath(courseId) : undefined;
  const moduleItem = coursePath?.modules.find((item) => item.id === moduleId);

  const {
    getModuleProgress,
    markQuestionAnswered,
    markActivityCompleted,
    completeModule,
    isModuleReadyToComplete,
    getMissingSteps,
  } = useProgress(courseId ?? "desconhecido");

  if (course === undefined || coursePath === undefined || moduleItem === undefined) {
    return <NotFound />;
  }

  const moduleProgress = getModuleProgress(moduleItem.id);
  const isTest = moduleItem.kind === "test";
  const orderedModules = [...coursePath.modules].sort((a, b) => a.order - b.order);
  const nextModuleItem = orderedModules.find((item) => item.order === moduleItem.order + 1);
  // Aula seguinte do plano que ainda não foi escrita: diz-se que está em breve.
  const upcomingLesson =
    nextModuleItem !== undefined
      ? undefined
      : coursePath.levels
          ?.flatMap((level) => level.blocks.flatMap((block) => block.lessons))
          .find((lesson) => lesson.order === moduleItem.order + 1);
  const level = coursePath.levels?.find((candidate) =>
    candidate.blocks.some((block) => block.lessons.some((lesson) => lesson.id === moduleItem.id)),
  );
  const lessonLabel = `${level !== undefined ? `Nível ${level.number} · ` : ""}Aula ${moduleItem.order} de ${getPathTotal(coursePath)}`;
  const courseHref = `/percursos/${pathSlug}`;

  const allActivities = moduleItem.lessons.flatMap((lesson) => lesson.activities);
  const allQuestions = moduleItem.lessons.flatMap((lesson) => lesson.questions);
  const doneCount =
    allActivities.filter((activity) => moduleProgress.activitiesCompleted[activity.id] === true).length +
    allQuestions.filter((question) => moduleProgress.questionsCorrect[question.id] === true).length;
  const totalSteps = allActivities.length + allQuestions.length;

  const readyToComplete = isModuleReadyToComplete(moduleItem);
  const missingSteps = getMissingSteps(moduleItem);
  const relatedTools = tools.filter(
    (tool) => tool.status === "available" && tool.relatedPathIds?.includes(courseId ?? "") === true,
  );

  const handleCompleteModule = (): void => {
    if (readyToComplete) completeModule(moduleItem.id);
  };

  return (
    <section className="module-page" data-tone={getPathTone(courseId ?? "")} aria-labelledby="module-title">
      <PageTitle title={moduleItem.title} />
      <div className="container module-page__container">
        {/* ---------- Cabeçalho ---------- */}
        <header className="module-page__header">
          <Link to={courseHref} className="module-page__back">
            ← Voltar ao percurso
          </Link>
          <SectionTitle
            id="module-title"
            headingLevel="h1"
            eyebrow={lessonLabel}
            title={moduleItem.title}
            description={moduleItem.description}
            align="left"
          />
          {!isTest && (
            <ProgressBar
              value={doneCount}
              max={totalSteps}
              label={`Progresso da aula ${moduleItem.title}`}
              displayText={`${doneCount} de ${totalSteps} passos concluídos`}
            />
          )}
        </header>

        {isTest && (
          <section className="module-page__section" aria-labelledby="teste-title">
            <h2 className="module-page__section-title" id="teste-title">
              Teste
            </h2>
            <p className="module-page__conclusion-text">
              Responde a todas as perguntas e carrega em "Entregar teste". Só vês o que está certo depois de entregares.
              Precisas de {PASS_PERCENT}% para passar e podes tentar as vezes que quiseres.
            </p>
            <LevelTest
              questions={moduleItem.lessons.flatMap((lesson) => lesson.questions)}
              alreadyPassed={moduleProgress.completed}
              onAnswer={(questionId, correct) => markQuestionAnswered(moduleItem.id, questionId, correct)}
              onPass={() => completeModule(moduleItem.id)}
            />
            {moduleProgress.completed && (
              <ModuleNavigation
                courseHref={courseHref}
                courseTitle={course.title}
                nextModule={
                  nextModuleItem !== undefined
                    ? { href: `/percursos/${pathSlug}/${nextModuleItem.id}`, title: nextModuleItem.title }
                    : undefined
                }
                upcomingTitle={upcomingLesson?.title}
              />
            )}
          </section>
        )}

        {!isTest && moduleItem.lessons.map((lesson) => (
          <div className="module-page__lesson" key={lesson.id}>
            {/* ---------- Relembrar ---------- */}
            {moduleItem.recap !== undefined && (
              <section className="module-page__section" aria-labelledby={`relembrar-${lesson.id}`}>
                <h2 className="module-page__section-title" id={`relembrar-${lesson.id}`}>
                  Relembrar
                </h2>
                <LessonBlock content={moduleItem.recap} />
              </section>
            )}

            {/* ---------- Introdução ---------- */}
            {lesson.intro.length > 0 && (
              <section
                className="module-page__section module-page__intro"
                aria-labelledby={`introducao-${lesson.id}`}
              >
                <h2 className="module-page__section-title" id={`introducao-${lesson.id}`}>
                  Introdução
                </h2>
                <LessonBlock content={lesson.intro} variant="intro" />
              </section>
            )}

            {/* ---------- Aprender ---------- */}
            <section className="module-page__section" aria-labelledby={`aprender-${lesson.id}`}>
              <h2 className="module-page__section-title" id={`aprender-${lesson.id}`}>
                Aprender
              </h2>
              <LessonBlock content={lesson.content} blocks={lesson.blocks} />
            </section>

            {/* ---------- Exemplos ---------- */}
            <section className="module-page__section" aria-labelledby={`exemplos-${lesson.id}`}>
              <h2 className="module-page__section-title" id={`exemplos-${lesson.id}`}>
                Exemplos do dia a dia
              </h2>
              <div className="module-page__examples-grid">
                {lesson.examples.map((example) => (
                  <ExampleCard key={example.id} example={example} />
                ))}
              </div>
            </section>

            {/* ---------- Praticar ---------- */}
            {lesson.activities.length > 0 && (
              <section className="module-page__section" aria-labelledby={`praticar-${lesson.id}`}>
                <h2 className="module-page__section-title" id={`praticar-${lesson.id}`}>
                  Praticar
                </h2>
                <div className="module-page__activities">
                  {lesson.activities.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      completed={moduleProgress.activitiesCompleted[activity.id] === true}
                      onComplete={(done) => markActivityCompleted(moduleItem.id, activity.id, done)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* ---------- Perguntas ---------- */}
            {lesson.questions.length > 0 && (
              <section className="module-page__section" aria-labelledby={`perguntas-${lesson.id}`}>
                <h2 className="module-page__section-title" id={`perguntas-${lesson.id}`}>
                  Perguntas
                </h2>
                <div className="module-page__questions">
                  {lesson.questions.map((question, index) => (
                    <QuestionCard
                      key={question.id}
                      question={question}
                      index={index + 1}
                      isCorrect={moduleProgress.questionsCorrect[question.id] === true}
                      onAnswer={(correct) => markQuestionAnswered(moduleItem.id, question.id, correct)}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        ))}

        {/* ---------- Resumo ---------- */}
        {!isTest && (
          <section className="module-page__section" aria-labelledby="resumo-title">
            <h2 className="module-page__section-title" id="resumo-title">
              Resumo
            </h2>
            <ModuleSummary summary={moduleItem.summary} />
          </section>
        )}

        {/* ---------- Ferramentas relacionadas (opcional, não afeta o progresso) ---------- */}
        {!isTest && relatedTools.length > 0 && (
          <section className="module-page__section module-page__related-tools" aria-labelledby="ferramentas-relacionadas-title">
            <h2 className="module-page__section-title" id="ferramentas-relacionadas-title">
              Experimenta também
            </h2>
            <div>
              <p className="module-page__related-tools-text">
                Faz as contas com os teus números. Os simuladores não contam para o progresso.
              </p>
              <ul className="module-page__related-tools-list">
                {relatedTools.map((tool) => (
                  <li key={tool.id}>
                    <Link to={`/ferramentas/${tool.id}`} className="module-page__related-tools-link">
                      {tool.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ---------- Conclusão ---------- */}
        {!isTest && (
          <section className="module-page__section module-page__conclusion" aria-labelledby="conclusao-title">
            <h2 className="module-page__section-title" id="conclusao-title">
              Conclusão
            </h2>

            {!moduleProgress.completed ? (
              <div>
                <p className="module-page__conclusion-text">
                  Para concluíres a aula, faz as atividades e acerta nas perguntas.
                </p>
                {missingSteps.length > 0 && (
                  <ul className="module-page__missing" aria-live="polite">
                    {missingSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ul>
                )}
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  onClick={handleCompleteModule}
                  disabled={!readyToComplete}
                >
                  Concluir aula
                </button>
              </div>
            ) : (
              <div>
                <p className="module-page__conclusion-text module-page__conclusion-text--done">
                  {moduleItem.conclusion}
                </p>
                <ModuleNavigation
                  courseHref={courseHref}
                  courseTitle={course.title}
                  nextModule={
                    nextModuleItem !== undefined
                      ? { href: `/percursos/${pathSlug}/${nextModuleItem.id}`, title: nextModuleItem.title }
                      : undefined
                  }
                  upcomingTitle={upcomingLesson?.title}
                />
              </div>
            )}
          </section>
        )}
      </div>
    </section>
  );
}
