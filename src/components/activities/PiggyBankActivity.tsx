import { useState } from "react";
import type { PiggyBankActivityConfig } from "../../types";
import { formatCents } from "../../utils/money";
import { ProgressBar } from "../ProgressBar";
import "../../styles/Estilo-atividades/PiggyBankActivity.css";

type PiggyBankActivityProps = {
  config: PiggyBankActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Mealheiro interativo: a criança escolhe quanto guardar a cada "semana"
 * até atingir o objetivo. A barra enche progressivamente.
 */
export function PiggyBankActivity({ config, completed, onComplete }: PiggyBankActivityProps) {
  const [savedCents, setSavedCents] = useState(0);
  const [weeks, setWeeks] = useState(0);

  const reachedGoal = savedCents >= config.goalCents;

  const handleAddWeek = (cents: number): void => {
    if (completed || reachedGoal) return;
    const next = savedCents + cents;
    setSavedCents(next);
    setWeeks((current) => current + 1);
    if (next >= config.goalCents) onComplete(true);
  };

  return (
    <div className="piggy-bank-activity">
      <p className="piggy-bank-activity__goal">
        Objetivo: <strong>{config.goalLabel}</strong> — {formatCents(config.goalCents)}
      </p>

      <ProgressBar
        value={Math.min(savedCents, config.goalCents)}
        max={config.goalCents}
        label={`Progresso do mealheiro para ${config.goalLabel}`}
        displayText={`Guardaste ${formatCents(Math.min(savedCents, config.goalCents))} de ${formatCents(config.goalCents)}`}
      />

      <div aria-live="polite" className="piggy-bank-activity__status">
        {reachedGoal
          ? `Parabéns! Atingiste o teu objetivo em ${weeks} semana${weeks === 1 ? "" : "s"}. 🎉`
          : `Faltam ${formatCents(config.goalCents - savedCents)} para o objetivo.`}
      </div>

      {!reachedGoal && (
        <div className="piggy-bank-activity__options" role="group" aria-label="Quanto guardar esta semana">
          <p className="piggy-bank-activity__options-label">Esta semana, quanto guardas?</p>
          <div className="piggy-bank-activity__buttons">
            {config.weeklyOptionsCents.map((cents) => (
              <button
                key={cents}
                type="button"
                className="btn btn--outline"
                onClick={() => handleAddWeek(cents)}
                disabled={completed}
              >
                + {formatCents(cents)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
