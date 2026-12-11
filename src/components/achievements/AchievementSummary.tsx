import { Link } from "react-router-dom";
import { useAchievements } from "../../hooks/useAchievements";
import { ProgressBar } from "../ProgressBar";
import { joinAchievementsWithDefinitions } from "../../utils/achievements";
import { AchievementIcon } from "./AchievementIcon";
import "../../styles/Estilo-conquistas/AchievementSummary.css";

const LAST_SHOWN = 3;

/**
 * Resumo "As minhas conquistas" para a página Conta (Fase 9): medalhas
 * desbloqueadas X de Y, as últimas 3 e ligação para a página Conquistas.
 */
export function AchievementSummary() {
  const { definitions, unlocked, unlockedCount, totalAchievements } = useAchievements();
  const recent = [...joinAchievementsWithDefinitions(unlocked, definitions)]
    .sort((a, b) => (a.unlockedAt < b.unlockedAt ? 1 : -1))
    .slice(0, LAST_SHOWN);

  return (
    <div className="achievement-summary">
      <p className="achievement-summary__count">
        Desbloqueaste <strong>{unlockedCount}</strong> de <strong>{totalAchievements}</strong> medalhas.
      </p>
      <ProgressBar
        value={unlockedCount}
        max={totalAchievements}
        label="Medalhas desbloqueadas"
        displayText={`${Math.round((unlockedCount / Math.max(1, totalAchievements)) * 100)}% das medalhas`}
      />

      {recent.length > 0 ? (
        <>
          <h3 className="achievement-summary__subtitle">Últimas medalhas</h3>
          <ul className="achievement-summary__recent">
            {recent.map(({ definition }) => (
              <li key={definition.id} className="achievement-summary__recent-item">
                <span className="achievement-summary__recent-icon" aria-hidden="true">
                  <AchievementIcon icon={definition.icon} size={20} />
                </span>
                <span className="achievement-summary__recent-title">{definition.title}</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="achievement-summary__empty">
          Ainda não tens medalhas — cada módulo concluído ou simulador experimentado desbloqueia uma. Começa por um
          percurso e vai aparecer por aqui!
        </p>
      )}

      <Link to="/conquistas" className="achievement-summary__link">
        Ver todas as conquistas →
      </Link>
    </div>
  );
}
