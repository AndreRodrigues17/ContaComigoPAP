import { useState } from "react";
import type { CoinsActivityConfig } from "../../types";
import { CoinChip } from "../money/CoinChip";
import { formatCents } from "../../utils/money";
import "../../styles/Estilo-atividades/CoinsActivity.css";

type CoinsActivityProps = {
  config: CoinsActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Atividade de formar uma quantia com moedas e notas de euro.
 * A criança clica nas moedas/notas para as juntar; um contador mostra o total.
 * Fica concluída quando o total corresponder exatamente à quantia pedida.
 */
export function CoinsActivity({ config, completed, onComplete }: CoinsActivityProps) {
  const [pickedCents, setPickedCents] = useState<number[]>([]);

  const total = pickedCents.reduce((sum, cents) => sum + cents, 0);
  const isExact = total === config.targetCents;

  const handleAdd = (cents: number): void => {
    if (completed) return;
    const next = [...pickedCents, cents];
    setPickedCents(next);
    const nextTotal = next.reduce((sum, value) => sum + value, 0);
    if (nextTotal === config.targetCents) onComplete(true);
  };

  const handleRemoveLast = (): void => {
    setPickedCents((current) => current.slice(0, -1));
  };

  const handleReset = (): void => {
    setPickedCents([]);
  };

  return (
    <div className="coins-activity">
      <p className="coins-activity__target">
        Quantia a formar: <strong>{formatCents(config.targetCents)}</strong>
      </p>

      <div className="coins-activity__denominations" role="group" aria-label="Moedas e notas disponíveis">
        {config.denominationsCents.map((cents) => (
          <CoinChip key={cents} cents={cents} onClick={() => handleAdd(cents)} disabled={completed} />
        ))}
      </div>

      <div className="coins-activity__total-row">
        <p aria-live="polite" className={`coins-activity__total ${isExact ? "coins-activity__total--exact" : ""}`}>
          Total: <strong>{formatCents(total)}</strong>
          {isExact && " — Está certo! 🎉"}
          {!isExact && total > config.targetCents && " — Passaste a quantia pedida."}
        </p>
        <div className="coins-activity__buttons">
          <button type="button" className="btn btn--outline btn--sm" onClick={handleRemoveLast} disabled={completed || pickedCents.length === 0}>
            Remover última
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={handleReset} disabled={completed || pickedCents.length === 0}>
            Recomeçar
          </button>
        </div>
      </div>

      {pickedCents.length > 0 && (
        <ul className="coins-activity__picked" aria-label="Moedas e notas escolhidas">
          {pickedCents.map((cents, index) => (
            <li key={index}>{formatCents(cents)}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
