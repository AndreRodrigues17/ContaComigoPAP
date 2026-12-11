import { useState } from "react";
import type { SplitAllowanceActivityConfig } from "../../types";
import { formatCents } from "../../utils/money";
import "../../styles/Estilo-atividades/SplitAllowanceActivity.css";

type SplitAllowanceActivityProps = {
  config: SplitAllowanceActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

const STEP_CENTS = 100;

/**
 * Divide uma mesada pelas partes definidas (ex.: Guardar, Gastar, Partilhar).
 * Valida que o total dividido é exatamente igual ao valor total.
 */
export function SplitAllowanceActivity({ config, completed, onComplete }: SplitAllowanceActivityProps) {
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(config.parts.map((part) => [part.id, 0])),
  );

  const total = Object.values(values).reduce((sum, value) => sum + value, 0);
  const remaining = config.totalCents - total;
  const isExact = remaining === 0;

  const changeValue = (partId: string, deltaCents: number): void => {
    if (completed) return;
    setValues((current) => {
      const currentValue = current[partId] ?? 0;
      const nextValue = Math.max(0, currentValue + deltaCents);
      const others = Object.entries(current)
        .filter(([id]) => id !== partId)
        .reduce((sum, [, value]) => sum + value, 0);
      if (others + nextValue > config.totalCents) return current; // não deixa ultrapassar o total
      return { ...current, [partId]: nextValue };
    });
  };

  const handleConfirm = (): void => {
    if (isExact) onComplete(true);
  };

  return (
    <div className="split-allowance-activity">
      <p className="split-allowance-activity__total">
        Mesada total: <strong>{formatCents(config.totalCents)}</strong>
      </p>

      <ul className="split-allowance-activity__list">
        {config.parts.map((part) => (
          <li key={part.id} className="split-allowance-activity__part">
            <div className="split-allowance-activity__part-header">
              <span>
                {part.label}
                {part.optional === true && <span className="split-allowance-activity__optional"> (opcional)</span>}
              </span>
              <strong>{formatCents(values[part.id] ?? 0)}</strong>
            </div>
            <div className="split-allowance-activity__controls">
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => changeValue(part.id, -STEP_CENTS)}
                disabled={completed || (values[part.id] ?? 0) <= 0}
                aria-label={`Diminuir valor de ${part.label}`}
              >
                − 1 €
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => changeValue(part.id, STEP_CENTS)}
                disabled={completed || remaining <= 0}
                aria-label={`Aumentar valor de ${part.label}`}
              >
                + 1 €
              </button>
            </div>
          </li>
        ))}
      </ul>

      <p aria-live="polite" className={`split-allowance-activity__status ${isExact ? "split-allowance-activity__status--ok" : ""}`}>
        {isExact
          ? "O total está certo! Podes confirmar o teu plano. 🎉"
          : remaining > 0
            ? `Ainda faltam ${formatCents(remaining)} para dividir.`
            : `Passaste ${formatCents(Math.abs(remaining))} do valor total.`}
      </p>

      {!completed && (
        <button type="button" className="btn btn--primary" onClick={handleConfirm} disabled={!isExact}>
          Confirmar plano
        </button>
      )}
    </div>
  );
}
