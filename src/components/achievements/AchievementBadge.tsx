import type { AchievementDefinition } from "../../types";
import { formatUnlockedDate } from "../../utils/achievements";
import { AchievementIcon } from "./AchievementIcon";
import "../../styles/Estilo-conquistas/AchievementBadge.css";

type AchievementBadgeProps = {
  definition: AchievementDefinition;
  /** Data (ISO) de desbloqueio; ausente quando a medalha está bloqueada. */
  unlockedAt?: string;
};

/**
 * Uma medalha (Fase 9): desbloqueada a cores, com data; bloqueada em
 * cinzento, com cadeado e a condição visível — o estado nunca é indicado
 * só pela cor (texto + ícone sempre).
 */
export function AchievementBadge({ definition, unlockedAt }: AchievementBadgeProps) {
  const isUnlocked = unlockedAt !== undefined;
  const stateText = isUnlocked
    ? `Desbloqueada em ${formatUnlockedDate(unlockedAt)}`
    : `Bloqueada: ${definition.condition}`;

  return (
    <li
      className={`achievement-badge ${isUnlocked ? "achievement-badge--unlocked" : "achievement-badge--locked"}`}
      aria-label={`${definition.title} — ${stateText}`}
    >
      <span className={`achievement-badge__icon ${isUnlocked ? "" : "achievement-badge__icon--locked"}`} aria-hidden="true">
        <AchievementIcon icon={definition.icon} locked={!isUnlocked} size={26} />
      </span>
      <div className="achievement-badge__body">
        <h3 className="achievement-badge__title">{definition.title}</h3>
        {isUnlocked && <p className="achievement-badge__description">{definition.description}</p>}
        <p className={`achievement-badge__state ${isUnlocked ? "" : "achievement-badge__state--locked"}`}>
          {isUnlocked ? (
            <>Desbloqueada em {formatUnlockedDate(unlockedAt)}</>
          ) : (
            <>
              <span className="visually-hidden">Bloqueada: </span>
              {definition.condition}
            </>
          )}
        </p>
      </div>
    </li>
  );
}
