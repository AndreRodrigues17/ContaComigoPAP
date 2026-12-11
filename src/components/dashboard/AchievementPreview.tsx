import { Link } from "react-router-dom";
import type { AchievementDefinition } from "../../types";
import { formatUnlockedDate } from "../../utils/achievements";
import { AchievementIcon } from "../achievements/AchievementIcon";
import "../../styles/Estilo-dashboard/AchievementPreview.css";

type AchievementPreviewProps = {
  /** Até 3 medalhas desbloqueadas mais recentes (já com a definição). */
  recent: Array<{ definition: AchievementDefinition; unlockedAt: string }>;
  /** A medalha bloqueada mais próxima (só quando o que falta é calculável). */
  next: { definition: AchievementDefinition; remainingText: string } | null;
  /** Certificados disponíveis (percursos concluídos). */
  certificates: Array<{ pathId: string; title: string }>;
};

/**
 * Pré-visualização de conquistas no Dashboard (Fase 10): as últimas 3
 * medalhas, a próxima mais próxima (com o que falta) e ligações para
 * `/conquistas` e para os certificados disponíveis.
 */
export function AchievementPreview({ recent, next, certificates }: AchievementPreviewProps) {
  return (
    <div className="achievement-preview">
      {recent.length === 0 ? (
        <p className="achievement-preview__empty">
          Ainda não tens medalhas — cada módulo concluído ou simulador experimentado desbloqueia uma. Vais ver que
          chegas lá!
        </p>
      ) : (
        <>
          <h3 className="achievement-preview__subtitle">Últimas medalhas</h3>
          <ul className="achievement-preview__recent">
            {recent.map(({ definition, unlockedAt }) => (
              <li key={definition.id} className="achievement-preview__chip">
                <span className="achievement-preview__chip-icon" aria-hidden="true">
                  <AchievementIcon icon={definition.icon} size={18} />
                </span>
                <span className="achievement-preview__chip-title">{definition.title}</span>
                <span className="achievement-preview__chip-date">{formatUnlockedDate(unlockedAt)}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {next !== null && (
        <div className="achievement-preview__next">
          <p className="achievement-preview__next-label">
            Próxima medalha: <strong>{next.definition.title}</strong>
          </p>
          <p className="achievement-preview__next-remaining">
            <span aria-hidden="true">◐</span> {next.remainingText}
          </p>
        </div>
      )}

      {certificates.length > 0 && (
        <div className="achievement-preview__certs">
          <h3 className="achievement-preview__subtitle">Certificados disponíveis</h3>
          <ul className="achievement-preview__certs-list">
            {certificates.map((certificate) => (
              <li key={certificate.pathId}>
                <Link to={`/certificado/${certificate.pathId}`} className="achievement-preview__cert-link">
                  Certificado: {certificate.title} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Link to="/conquistas" className="achievement-preview__all-link">
        Ver todas as conquistas →
      </Link>
    </div>
  );
}
