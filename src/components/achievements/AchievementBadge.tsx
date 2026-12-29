import type { AchievementContext, AchievementDefinition } from "../../types";
import { DIFFICULTY_LABELS } from "../../data/achievements";
import { formatUnlockedDate, getAchievementCount } from "../../utils/achievements";
import { AchievementIcon } from "./AchievementIcon";
import "../../styles/Estilo-conquistas/AchievementBadge.css";

type AchievementBadgeProps = {
  definition: AchievementDefinition;
  context: AchievementContext;
  /** Data (ISO) de desbloqueio; ausente quando a medalha está bloqueada. */
  unlockedAt?: string;
};

/**
 * Uma medalha: ganha, com a cor da dificuldade e a data; bloqueada, com
 * cadeado, a condição e o que já foi feito. Nem o estado nem a dificuldade
 * dependem só da cor: aparecem sempre em texto.
 */
export function AchievementBadge({ definition, context, unlockedAt }: AchievementBadgeProps) {
  const isUnlocked = unlockedAt !== undefined;
  const showCount = !isUnlocked && definition.unit !== undefined && definition.target > 1;

  return (
    <li className="achievement-badge" data-difficulty={definition.difficulty}>
      <span
        className={`achievement-badge__icon ${isUnlocked ? "" : "achievement-badge__icon--locked"}`}
        aria-hidden="true"
      >
        <AchievementIcon icon={definition.icon} locked={!isUnlocked} size={26} />
      </span>
      <div className="achievement-badge__body">
        <h3 className="achievement-badge__title">{definition.title}</h3>
        <p className="achievement-badge__description">
          {!isUnlocked && <span className="visually-hidden">Bloqueada: </span>}
          {isUnlocked ? definition.description : definition.condition}
        </p>
        <p className="achievement-badge__meta">
          <span className="achievement-badge__difficulty">
            <span className="visually-hidden">Dificuldade: </span>
            {DIFFICULTY_LABELS[definition.difficulty]}
          </span>
          {isUnlocked && (
            <span className="achievement-badge__date">Desbloqueada em {formatUnlockedDate(unlockedAt)}</span>
          )}
          {showCount && (
            <span>
              {getAchievementCount(definition, context)} de {definition.target} {definition.unit?.[1]}
            </span>
          )}
        </p>
      </div>
    </li>
  );
}
