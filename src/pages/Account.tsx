import { useState } from "react";
import { Link } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { ProfileForm } from "../components/account/ProfileForm";
import { ContinueCard } from "../components/account/ContinueCard";
import { GlobalProgress } from "../components/account/GlobalProgress";
import { PathProgressCard } from "../components/account/PathProgressCard";
import { CompletedModulesList } from "../components/account/CompletedModulesList";
import { DataManagement } from "../components/account/DataManagement";
import { AchievementSummary } from "../components/achievements/AchievementSummary";
import { SessionPanel } from "../components/account/SessionPanel";
import { useProfile } from "../hooks/useProfile";
import { useSession } from "../hooks/useSession";
import { useAllProgress, useGlobalProgress } from "../hooks/useGlobalProgress";
import type { UserProfile } from "../types";
import { courses } from "../data/courses";
import { coursePaths } from "../data/coursePaths";
import { listCompletedModules } from "../utils/progressSummary";
import { PageTitle } from "../components/PageTitle";
import "../styles/Estilo-conta/Account.css";

/**
 * Página "Conta" (Fase 8): sessão, perfil, progresso global e por percurso,
 * "continuar onde ficaste", módulos concluídos e gestão de dados. A conta
 * guarda tudo; sem sessão, os dados ficam só neste navegador.
 */
export function Account() {
  const { profile, storageUnavailable, saveProfile, replaceProfile } = useProfile();
  const { status, account, updateAccount, deleteAccount } = useSession();
  // Só muda quando os dados são substituídos por fora (importação/eliminação),
  // para forçar o ProfileForm a reinicializar-se com os novos valores — nunca
  // muda ao guardar o próprio formulário, para não perder a mensagem de sucesso.
  const [profileResetKey, setProfileResetKey] = useState(0);
  const globalProgress = useGlobalProgress(profile?.preferredPathId ?? null);
  const progressByPathId = useAllProgress();
  const orderedCourses = [...courses].sort((a, b) => a.order - b.order);
  const completedModules = listCompletedModules(courses, coursePaths, progressByPathId);

  const isPlatformComplete = globalProgress.totalModules > 0 && globalProgress.completedModules === globalProgress.totalModules;

  // Com sessão iniciada, o nome e o percurso guardam-se na conta (que os copia
  // para o perfil local); sem sessão, só no perfil local.
  const handleSaveProfile = async (input: { name: string; preferredPathId: string | null }): Promise<string | null> => {
    if (account === null) {
      saveProfile(input);
      return null;
    }
    const error = await updateAccount({ nome: input.name, percursoId: input.preferredPathId });
    return error?.message ?? null;
  };

  const handleReplaceProfile = async (next: UserProfile | null): Promise<string | null> => {
    if (account !== null) return next === null ? null : handleSaveProfile(next);
    replaceProfile(next);
    return null;
  };

  return (
    <section className="section account-page" aria-labelledby="conta-title">
      <PageTitle title="Conta" />
      <div className="container account-page__container">
        <header className="account-page__header">
          <SectionTitle
            id="conta-title"
            headingLevel="h1"
            align="left"
            eyebrow="Conta"
            title="A tua conta"
            description={
              account === null
                ? "Sem conta, os teus dados ficam guardados só neste navegador."
                : "Os teus dados estão guardados na conta. Entra noutro computador e continuas onde ficaste."
            }
          />
          <p className="account-page__dashboard-link">
            As aulas, as medalhas e os simuladores que já usaste estão em{" "}
            <Link to="/dashboard" className="account-page__dashboard-anchor">
              O meu progresso
            </Link>
            .
          </p>
          {storageUnavailable && (
            <p className="account-page__storage-warning" role="alert">
              Não conseguimos guardar dados neste navegador. Podes usar o site à mesma, mas o que fizeres hoje pode
              perder-se quando fechares a página.
            </p>
          )}
        </header>

        <section className="account-page__section" aria-labelledby="sessao-title">
          <h2 className="account-page__section-title" id="sessao-title">
            {account === null ? "Entrar ou criar conta" : "Sessão iniciada"}
          </h2>
          <SessionPanel />
        </section>

        <section className="account-page__section" aria-labelledby="perfil-title">
          <h2 className="account-page__section-title" id="perfil-title">
            {profile === null ? "Cria o teu perfil" : "O teu perfil"}
          </h2>
          {/* A key muda sempre que o perfil é substituído por fora (importação/eliminação de dados),
              ou quando alguém entra ou sai, forçando o formulário a reinicializar-se com os novos valores. */}
          <ProfileForm
            key={`${status}-${profileResetKey}`}
            profile={profile}
            courses={courses}
            onSave={handleSaveProfile}
          />
        </section>

        <section className="account-page__section" aria-labelledby="continuar-title">
          <h2 className="account-page__section-title visually-hidden" id="continuar-title">
            Continuar onde ficaste
          </h2>
          <ContinueCard summary={globalProgress} />
        </section>

        <section className="account-page__section" aria-labelledby="progresso-global-title">
          <h2 className="account-page__section-title" id="progresso-global-title">
            Progresso total
          </h2>
          {isPlatformComplete && (
            <p className="account-page__congrats" role="status">
              🎉 Parabéns! Já concluíste todas as aulas do ContaComigo. Podes revê-las sempre que
              quiseres.
            </p>
          )}
          <GlobalProgress summary={globalProgress} />
        </section>

        <section className="account-page__section" aria-labelledby="progresso-percursos-title">
          <h2 className="account-page__section-title" id="progresso-percursos-title">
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

        <section className="account-page__section" aria-labelledby="modulos-concluidos-title">
          <h2 className="account-page__section-title" id="modulos-concluidos-title">
            Aulas concluídas
          </h2>
          <CompletedModulesList entries={completedModules} />
        </section>

        <section className="account-page__section" aria-labelledby="conquistas-resumo-title">
          <h2 className="account-page__section-title" id="conquistas-resumo-title">
            As minhas conquistas
          </h2>
          <AchievementSummary />
        </section>

        <section className="account-page__section" aria-labelledby="meus-dados-title">
          <h2 className="account-page__section-title" id="meus-dados-title">
            Os meus dados
          </h2>
          <p className="account-page__data-description">
            Podes exportar uma cópia de segurança, importá-la mais tarde, neste ou noutro navegador, ou eliminar
            tudo.{" "}
            {account === null &&
              "Sem conta, se limpares os dados do navegador, perdes o progresso: exporta uma cópia de vez em quando."}
          </p>
          <DataManagement
            profile={profile}
            hasAnyData={profile !== null || globalProgress.completedModules > 0 || completedModules.length > 0}
            hasAccount={account !== null}
            onDeleteAccount={async () => (await deleteAccount())?.message ?? null}
            onReplaceProfile={handleReplaceProfile}
            onDataChanged={() => {
              // O progresso atualiza-se sozinho (evento contacomigo:progress-changed);
              // o perfil é substituído via onReplaceProfile, mas o ProfileForm só reinicializa
              // os seus campos internos quando esta key muda (importação/eliminação de dados).
              setProfileResetKey((key) => key + 1);
            }}
          />
        </section>
      </div>
    </section>
  );
}
