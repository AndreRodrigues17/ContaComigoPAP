import { Link } from "react-router-dom";
import { SectionTitle } from "../components/SectionTitle";
import { ProgressBar } from "../components/ProgressBar";
import { AchievementGrid } from "../components/achievements/AchievementGrid";
import { CertificateCard } from "../components/achievements/CertificateCard";
import { useAchievements } from "../hooks/useAchievements";
import { useProfile } from "../hooks/useProfile";
import { useAllProgress, useGlobalProgress } from "../hooks/useGlobalProgress";
import { courses } from "../data/courses";
import { getCertificateInfo } from "../utils/achievements";
import "../styles/Estilo-conquistas/Conquistas.css";

/**
 * Página "Conquistas" (Fase 9): resumo de medalhas desbloqueadas, grelha
 * por categoria e secção de certificados de percurso. Tudo calculado a
 * partir dos dados reais (progresso, perfil e simuladores usados) — sem
 * XP, níveis, pontos nem comparações entre utilizadores.
 */
export function Conquistas() {
  const { definitions, unlockedMap, unlockedCount, totalAchievements, pathCompletionDates, storageUnavailable } =
    useAchievements();
  const { profile } = useProfile();
  const globalProgress = useGlobalProgress(profile?.preferredPathId ?? null);
  const progressByPathId = useAllProgress();
  const orderedCourses = [...courses].sort((a, b) => a.order - b.order);
  const percent = Math.round((unlockedCount / Math.max(1, totalAchievements)) * 100);

  return (
    <section className="section conquistas-page" aria-labelledby="conquistas-title">
      <div className="container">
        <SectionTitle
          id="conquistas-title"
          headingLevel="h1"
          eyebrow="Conquistas"
          title="As tuas medalhas e certificados"
          description="Cada medalha marca um passo real na tua aprendizagem. Desbloqueia-as ao teu ritmo — aqui ninguém compete com ninguém."
        />

        {storageUnavailable && (
          <p className="conquistas-page__storage-warning" role="alert">
            O armazenamento local está indisponível ou corrompido: as medalhas desta visita funcionam apenas em
            memória e podem não ficar guardadas.
          </p>
        )}

        <div className="conquistas-page__summary">
          <p className="conquistas-page__count">
            <strong>{unlockedCount}</strong> de <strong>{totalAchievements}</strong> medalhas desbloqueadas
          </p>
          <ProgressBar
            value={unlockedCount}
            max={totalAchievements}
            label="Medalhas desbloqueadas"
            displayText={`${percent}%`}
          />
          {unlockedCount === 0 && (
            <p className="conquistas-page__empty" role="status">
              Ainda não desbloqueaste nenhuma medalha — mas estás a um passo disso! Cria o teu perfil na{" "}
              <Link to="/conta">Conta</Link> ou começa um módulo em <Link to="/percursos">Percursos</Link> e a
              primeira medalha é tua.
            </p>
          )}
        </div>

        <AchievementGrid definitions={definitions} unlockedMap={unlockedMap} />

        <section className="conquistas-page__certificates" aria-labelledby="certificados-title">
          <h2 className="conquistas-page__section-title" id="certificados-title">
            Certificados
          </h2>
          <p className="conquistas-page__section-description">
            Ao concluíres um percurso completo, ganhas um certificado que podes ver e guardar em PDF (através da
            impressão do navegador).
          </p>
          <div className="conquistas-page__certificates-grid">
            {orderedCourses.map((course) => (
              <CertificateCard
                key={course.id}
                info={getCertificateInfo(course.id, progressByPathId, pathCompletionDates)}
                pathSummary={globalProgress.paths.find((path) => path.pathId === course.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
