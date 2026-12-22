import { ContinueCard } from "../components/account/ContinueCard";
import { PathProgressCard } from "../components/account/PathProgressCard";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { StatCard } from "../components/dashboard/StatCard";
import { CurrentPathCard } from "../components/dashboard/CurrentPathCard";
import { NextStepsList } from "../components/dashboard/NextStepsList";
import { AchievementPreview } from "../components/dashboard/AchievementPreview";
import { ToolsStatusList } from "../components/dashboard/ToolsStatusList";
import { RecentActivityList } from "../components/dashboard/RecentActivityList";
import { useDashboard } from "../hooks/useDashboard";
import { useAchievements } from "../hooks/useAchievements";
import { courses } from "../data/courses";
import { tools } from "../data/tools";
import { joinAchievementsWithDefinitions, getCertificateInfo } from "../utils/achievements";
import { PageTitle } from "../components/PageTitle";
import "../styles/Estilo-dashboard/Dashboard.css";

/**
 * Página "Dashboard" (Fase 10): uma vista de resumo com tudo o que o
 * utilizador já fez e o que pode fazer a seguir — percurso atual, progresso,
 * conquistas, simuladores, próximos passos e atividade recente. Liga à Conta
 * (perfil/gestão de dados) e a Conquistas (lista completa); não substitui
 * nenhuma das duas. Sem XP, níveis, pontos nem comparações.
 */
export function Dashboard() {
  const { data, profile, storageUnavailable, allDone, currentPathId, recentActivity, progressByPathId, globalProgress } =
    useDashboard();
  const { definitions, pathCompletionDates } = useAchievements();
  const orderedCourses = [...courses].sort((a, b) => a.order - b.order);

  const currentCourse = currentPathId !== null ? courses.find((course) => course.id === currentPathId) : undefined;
  const currentSummary =
    currentPathId !== null ? globalProgress.paths.find((path) => path.pathId === currentPathId) : undefined;
  const recentJoined = joinAchievementsWithDefinitions(data.recentAchievements, definitions);
  const nextJoined =
    data.nextAchievement !== null
      ? {
          definition: definitions.find((definition) => definition.id === data.nextAchievement?.achievementId),
          remainingText: data.nextAchievement.remainingText,
        }
      : null;
  const availableCertificates = orderedCourses
    .map((course) => ({ course, info: getCertificateInfo(course.id, progressByPathId, pathCompletionDates) }))
    .filter((entry) => entry.info.available)
    .map((entry) => ({ pathId: entry.course.id, title: entry.course.title }));

  return (
    <section className="section dashboard-page" aria-labelledby="dashboard-title">
      <PageTitle title="O meu progresso" />
      <div className="container">
        <h2 className="visually-hidden" id="dashboard-title">
          O meu progresso
        </h2>

        {storageUnavailable && (
          <p className="dashboard-page__storage-warning" role="alert">
            Não conseguimos guardar dados neste navegador. Podes usar o site à mesma, mas o que fizeres hoje pode
            perder-se quando fechares a página.
          </p>
        )}

        {/* 1. Cabeçalho */}
        <DashboardHeader profile={profile} />

        {/* 2. Continuar */}
        <section className="dashboard-page__section dashboard-page__section--continue" aria-labelledby="dashboard-continue-title">
          <h2 className="visually-hidden" id="dashboard-continue-title">
            Continuar a aula
          </h2>
          <ContinueCard summary={globalProgress} />
        </section>

        {/* 3. Resumo rápido */}
        <section className="dashboard-page__section" aria-labelledby="dashboard-stats-title">
          <h2 className="dashboard-page__section-title" id="dashboard-stats-title">
            O teu resumo
          </h2>
          <div className="dashboard-page__stats">
            <StatCard
              value={data.summary.modules.completed}
              total={data.summary.modules.total}
              label="aulas concluídas"
              ariaLabel={`${data.summary.modules.completed} de ${data.summary.modules.total} aulas concluídas`}
            />
            <StatCard
              value={data.summary.paths.completed}
              total={data.summary.paths.total}
              label="percursos concluídos"
              ariaLabel={`${data.summary.paths.completed} de ${data.summary.paths.total} percursos concluídos`}
            />
            <StatCard
              value={data.summary.achievements.unlocked}
              total={data.summary.achievements.total}
              label="medalhas desbloqueadas"
              ariaLabel={`${data.summary.achievements.unlocked} de ${data.summary.achievements.total} medalhas desbloqueadas`}
            />
            <StatCard
              value={data.summary.tools.used}
              total={data.summary.tools.total}
              label="simuladores utilizados"
              ariaLabel={`${data.summary.tools.used} de ${data.summary.tools.total} simuladores utilizados`}
            />
          </div>
        </section>

        {/* 4. Percurso atual */}
        <section className="dashboard-page__section" aria-labelledby="dashboard-current-title">
          <h2 className="dashboard-page__section-title" id="dashboard-current-title">
            Percurso atual
          </h2>
          {currentCourse !== undefined && currentSummary !== undefined ? (
            <CurrentPathCard course={currentCourse} summary={currentSummary} />
          ) : (
            <p className="dashboard-page__empty" role="status">
              Ainda não tens um percurso atual. Começa uma aula em Percursos ou escolhe o teu percurso preferido na
              Conta.
            </p>
          )}
        </section>

        {/* 5. Progresso por percurso */}
        <section className="dashboard-page__section" aria-labelledby="dashboard-paths-title">
          <h2 className="dashboard-page__section-title" id="dashboard-paths-title">
            Progresso por percurso
          </h2>
          <div className="ledger">
            {orderedCourses.map((course) => {
              const summary = globalProgress.paths.find((path) => path.pathId === course.id);
              if (summary === undefined) return null;
              return <PathProgressCard key={course.id} course={course} summary={summary} />;
            })}
          </div>
        </section>

        {/* 6. Conquistas */}
        <section className="dashboard-page__section" aria-labelledby="dashboard-achievements-title">
          <h2 className="dashboard-page__section-title" id="dashboard-achievements-title">
            Conquistas
          </h2>
          <AchievementPreview
            recent={recentJoined}
            next={
              nextJoined !== null && nextJoined.definition !== undefined
                ? { definition: nextJoined.definition, remainingText: nextJoined.remainingText }
                : null
            }
            certificates={availableCertificates}
          />
        </section>

        {/* 7. Simuladores */}
        <section className="dashboard-page__section" aria-labelledby="dashboard-tools-title">
          <h2 className="dashboard-page__section-title" id="dashboard-tools-title">
            Simuladores
          </h2>
          <ToolsStatusList tools={tools} toolsStatus={data.toolsStatus} />
        </section>

        {/* 8. Próximos passos */}
        {(data.nextSteps.length > 0 || allDone) && (
          <section className="dashboard-page__section dashboard-page__section--next" aria-labelledby="dashboard-next-title">
            <h2 className="dashboard-page__section-title" id="dashboard-next-title">
              Próximos passos
            </h2>
            <NextStepsList steps={data.nextSteps} allDone={allDone} />
          </section>
        )}

        {/* 9. Atividade recente (só se houver dados) */}
        {recentActivity.length > 0 && (
          <section className="dashboard-page__section" aria-labelledby="dashboard-recent-title">
            <h2 className="dashboard-page__section-title" id="dashboard-recent-title">
              Atividade recente
            </h2>
            <RecentActivityList items={recentActivity} />
          </section>
        )}
      </div>
    </section>
  );
}
