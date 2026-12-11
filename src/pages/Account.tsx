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
import { useProfile } from "../hooks/useProfile";
import { useAllProgress, useGlobalProgress } from "../hooks/useGlobalProgress";
import { courses } from "../data/courses";
import { coursePaths } from "../data/coursePaths";
import { listCompletedModules } from "../utils/progressSummary";
import "../styles/Estilo-conta/Account.css";

/**
 * Página "Conta" (Fase 8): perfil local, progresso global e por percurso,
 * "continuar onde ficaste", módulos concluídos e gestão de dados — tudo
 * guardado só neste navegador, sem login nem servidor.
 */
export function Account() {
  const { profile, storageUnavailable, saveProfile, replaceProfile } = useProfile();
  // Só muda quando os dados são substituídos por fora (importação/eliminação),
  // para forçar o ProfileForm a reinicializar-se com os novos valores — nunca
  // muda ao guardar o próprio formulário, para não perder a mensagem de sucesso.
  const [profileResetKey, setProfileResetKey] = useState(0);
  const globalProgress = useGlobalProgress(profile?.preferredPathId ?? null);
  const progressByPathId = useAllProgress();
  const orderedCourses = [...courses].sort((a, b) => a.order - b.order);
  const completedModules = listCompletedModules(courses, coursePaths, progressByPathId);

  const isPlatformComplete = globalProgress.totalModules > 0 && globalProgress.completedModules === globalProgress.totalModules;

  return (
    <section className="section account-page" aria-labelledby="conta-title">
      <div className="container account-page__container">
        <header className="account-page__header">
          <SectionTitle
            id="conta-title"
            headingLevel="h1"
            align="left"
            eyebrow="Conta"
            title="A tua conta"
            description="Os teus dados ficam guardados apenas neste navegador. Não há login, nem palavra-passe, nem envio para nenhum servidor."
          />
          <p className="account-page__dashboard-link">
            Vês tudo o que já fizeste num só lugar no{" "}
            <Link to="/dashboard" className="account-page__dashboard-anchor">
              Dashboard
            </Link>
            .
          </p>
          {storageUnavailable && (
            <p className="account-page__storage-warning" role="alert">
              Não foi possível guardar os teus dados neste navegador (o armazenamento local está indisponível ou os
              dados guardados estão corrompidos). Tudo vai continuar a funcionar nesta visita, mas o perfil pode não
              ficar guardado depois de fechares a página.
            </p>
          )}
        </header>

        <section className="account-page__section" aria-labelledby="perfil-title">
          <h2 className="account-page__section-title" id="perfil-title">
            {profile === null ? "Cria o teu perfil" : "O teu perfil"}
          </h2>
          {/* A key muda sempre que o perfil é substituído por fora (importação/eliminação de dados),
              forçando o formulário a reinicializar-se com os novos valores, sem sincronizar estado num efeito. */}
          <ProfileForm key={profileResetKey} profile={profile} courses={courses} onSave={saveProfile} />
        </section>

        <section className="account-page__section" aria-labelledby="continuar-title">
          <h2 className="account-page__section-title visually-hidden" id="continuar-title">
            Continuar onde ficaste
          </h2>
          <ContinueCard summary={globalProgress} />
        </section>

        <section className="account-page__section" aria-labelledby="progresso-global-title">
          <h2 className="account-page__section-title" id="progresso-global-title">
            Progresso global
          </h2>
          {isPlatformComplete && (
            <p className="account-page__congrats" role="status">
              🎉 Parabéns! Já concluíste todos os módulos disponíveis no ContaComigo — continua a rever os percursos
              sempre que precisares.
            </p>
          )}
          <GlobalProgress summary={globalProgress} />
        </section>

        <section className="account-page__section" aria-labelledby="progresso-percursos-title">
          <h2 className="account-page__section-title" id="progresso-percursos-title">
            Progresso por percurso
          </h2>
          <div className="account-page__paths-grid">
            {orderedCourses.map((course) => {
              const summary = globalProgress.paths.find((path) => path.pathId === course.id);
              if (summary === undefined) return null;
              return <PathProgressCard key={course.id} course={course} summary={summary} />;
            })}
          </div>
        </section>

        <section className="account-page__section" aria-labelledby="modulos-concluidos-title">
          <h2 className="account-page__section-title" id="modulos-concluidos-title">
            Módulos concluídos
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
            Podes exportar uma cópia de segurança, importá-la mais tarde (neste ou noutro navegador) ou eliminar
            tudo o que está guardado.
          </p>
          <DataManagement
            profile={profile}
            hasAnyData={profile !== null || globalProgress.completedModules > 0 || completedModules.length > 0}
            onReplaceProfile={replaceProfile}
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
