import { useEffect, useRef } from "react";
import type { AchievementDefinition } from "../../types";
import { AchievementIcon } from "./AchievementIcon";
import "../../styles/Estilo-conquistas/UnlockToast.css";

type UnlockToastProps = {
  /** Medalhas desbloqueadas neste momento (agrupadas numa só notificação). */
  achievements: Array<{ definition: AchievementDefinition; unlockedAt: string }>;
  onDismiss: () => void;
};

const AUTO_DISMISS_MS = 10000;
const MAX_SHOWN = 3;

/**
 * Notificação de novas medalhas (Fase 9): aparece quando há desbloqueios,
 * agrupando vários numa única toast; fecha sozinha ao fim de alguns
 * segundos e pode ser fechada manualmente. Usa `role="status"` com
 * `aria-live="polite"` (anuncia sem roubar o foco) e a animação é
 * desativada com `prefers-reduced-motion` (CSS).
 */
export function UnlockToast({ achievements, onDismiss }: UnlockToastProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const visible = achievements.length > 0;

  // Fecha sozinha ao fim de AUTO_DISMISS_MS (temporário reiniciado se
  // surgirem medalhas novas entretanto).
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onDismiss, AUTO_DISMISS_MS);
    return () => window.clearTimeout(timer);
  }, [achievements, visible, onDismiss]);

  if (!visible) return null;

  const shown = achievements.slice(0, MAX_SHOWN);
  const remaining = achievements.length - shown.length;
  const heading =
    achievements.length === 1
      ? "Nova medalha desbloqueada!"
      : `Desbloqueaste ${achievements.length} novas medalhas!`;

  return (
    <div className="unlock-toast" role="status" aria-live="polite" data-testid="unlock-toast">
      <div className="unlock-toast__body">
        <p className="unlock-toast__title">{heading}</p>
        <ul className="unlock-toast__list">
          {shown.map(({ definition }) => (
            <li key={definition.id} className="unlock-toast__item">
              <span className="unlock-toast__item-icon" aria-hidden="true">
                <AchievementIcon icon={definition.icon} size={20} />
              </span>
              {definition.title}
            </li>
          ))}
          {remaining > 0 && <li className="unlock-toast__item unlock-toast__item--more">e mais {remaining}…</li>}
        </ul>
      </div>
      <button
        ref={closeRef}
        type="button"
        className="unlock-toast__close"
        onClick={onDismiss}
        aria-label="Fechar notificação de novas medalhas"
      >
        ×
      </button>
    </div>
  );
}
