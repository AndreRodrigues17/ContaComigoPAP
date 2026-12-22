import { Link } from "react-router-dom";
import type { CertificateInfo, PathProgressSummary } from "../../types";
import { Button } from "../Button";
import { ProgressBar } from "../ProgressBar";
import { getCourseSlug } from "../../data/routeSlugs";
import { formatUnlockedDate } from "../../utils/achievements";
import { getPathTone } from "../../utils/pathTone";
import "../../styles/Estilo-conquistas/CertificateCard.css";

type CertificateCardProps = {
  info: CertificateInfo;
  /** Resumo de progresso do percurso (para os cartões "Por concluir"). */
  pathSummary: PathProgressSummary | undefined;
};

/**
 * Cartão de certificado na página Conquistas (Fase 9): "Disponível" com
 * botão para ver o certificado, ou "Por concluir" com o progresso do
 * percurso e uma ligação para continuar.
 */
export function CertificateCard({ info, pathSummary }: CertificateCardProps) {
  const completed = info.available;
  const pathSlug = getCourseSlug(info.pathId);
  const percent =
    pathSummary !== undefined && pathSummary.totalModules > 0
      ? Math.round((pathSummary.completedModules / pathSummary.totalModules) * 100)
      : 0;

  return (
    <article
      data-tone={getPathTone(info.pathId)}
      className={`certificate-card ${completed ? "certificate-card--available" : "certificate-card--pending"}`}
      aria-label={`Certificado do percurso ${info.pathTitle}, ${completed ? "disponível" : "por concluir"}`}
    >
      <span className="certificate-card__seal" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="10" r="6" />
          <path d="m8.8 15.2-1.6 6 4.8-2.6 4.8 2.6-1.6-6" />
          <path d="m12 7.2.9 1.8 2 .3-1.4 1.4.3 2-1.8-1-1.8 1 .3-2-1.4-1.4 2-.3z" />
        </svg>
      </span>
      <h3 className="certificate-card__title">{info.pathTitle}</h3>
      {completed ? (
        <>
          <p className="certificate-card__status certificate-card__status--done">
            Disponível{info.completedAt !== null ? `, concluído em ${formatUnlockedDate(info.completedAt)}` : ""}
          </p>
          <Button to={`/certificado/${info.pathId}`} size="sm">
            Ver certificado
          </Button>
        </>
      ) : (
        <>
          <p className="certificate-card__status">Por concluir</p>
          <ProgressBar
            value={pathSummary?.completedModules ?? 0}
            max={pathSummary?.totalModules ?? 0}
            label={`Progresso do percurso ${info.pathTitle}`}
            displayText={`${percent}% concluído (${pathSummary?.completedModules ?? 0} de ${pathSummary?.totalModules ?? 0} aulas)`}
          />
          {pathSlug !== undefined && (
            <Link to={`/percursos/${pathSlug}`} className="certificate-card__link">
              {(pathSummary?.completedModules ?? 0) === 0 ? "Começar o percurso →" : "Continuar o percurso →"}
            </Link>
          )}
        </>
      )}
    </article>
  );
}
