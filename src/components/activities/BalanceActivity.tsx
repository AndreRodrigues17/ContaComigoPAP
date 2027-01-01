import { useState } from "react";
import type { BalanceActivityConfig } from "../../types";
import { formatCents, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import "../../styles/Estilo-atividades/BalanceActivity.css";

type BalanceActivityProps = {
  config: BalanceActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

type MovementChoice = "receita" | "despesa" | null;

/**
 * Atividade de classificar movimentos (receita/despesa) e calcular o saldo
 * final. As classificações e o saldo introduzido são validados no fim.
 */
export function BalanceActivity({ config, completed, onComplete }: BalanceActivityProps) {
  const [choices, setChoices] = useState<Record<string, MovementChoice>>(
    () => Object.fromEntries(config.movements.map((movement) => [movement.id, null])),
  );
  const [balanceInput, setBalanceInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [balanceError, setBalanceError] = useState<string | undefined>(undefined);

  const correctBalanceCents =
    config.startingBalanceCents +
    config.movements.reduce(
      (sum, movement) => sum + (movement.correctType === "receita" ? movement.amountCents : -movement.amountCents),
      0,
    );

  const labels = config.labels;
  const allClassified = config.movements.every((movement) => choices[movement.id] !== null);
  const allCorrectClassification = config.movements.every(
    (movement) => choices[movement.id] === movement.correctType,
  );

  const handleChoose = (movementId: string, choice: MovementChoice): void => {
    if (completed) return;
    setChoices((current) => ({ ...current, [movementId]: choice }));
    setChecked(false);
  };

  const handleCheck = (): void => {
    if (!allClassified) return;

    const parsedCents = parseEurosToCents(balanceInput);
    if (parsedCents === null) {
      setBalanceError("Escreve um valor válido, por exemplo 12,50.");
      return;
    }
    setBalanceError(undefined);
    setChecked(true);

    const balanceMatches = parsedCents === correctBalanceCents;
    if (allCorrectClassification && balanceMatches) onComplete(true);
  };

  return (
    <div className="balance-activity">
      <ul className="balance-activity__list">
        {config.movements.map((movement) => {
          const choice = choices[movement.id];
          const showResult = checked;
          const isCorrect = choice === movement.correctType;
          return (
            <li
              key={movement.id}
              className={`balance-activity__item ${
                showResult ? (isCorrect ? "balance-activity__item--correct" : "balance-activity__item--incorrect") : ""
              }`}
            >
              <div className="balance-activity__item-info">
                <span>{movement.label}</span>
                <strong>{formatCents(movement.amountCents)}</strong>
              </div>
              <div className="balance-activity__choices" role="group" aria-label={`Classificar: ${movement.label}`}>
                <button
                  type="button"
                  className={`btn btn--sm ${choice === "receita" ? "btn--primary" : "btn--outline"}`}
                  onClick={() => handleChoose(movement.id, "receita")}
                  disabled={completed}
                >
                  {labels?.in ?? "Receita (entra)"}
                </button>
                <button
                  type="button"
                  className={`btn btn--sm ${choice === "despesa" ? "btn--primary" : "btn--outline"}`}
                  onClick={() => handleChoose(movement.id, "despesa")}
                  disabled={completed}
                >
                  {labels?.out ?? "Despesa (sai)"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="balance-activity__balance">
        <EuroInput
          id="saldo-final"
          label={labels?.question ?? "Qual é o saldo final do mês?"}
          value={balanceInput}
          onChange={(value) => {
            setBalanceInput(value);
            setChecked(false);
          }}
          placeholder="0,00"
          errorMessage={balanceError}
          disabled={completed}
        />
      </div>

      {!completed && (
        <button type="button" className="btn btn--primary" onClick={handleCheck} disabled={!allClassified}>
          Verificar
        </button>
      )}

      {checked && (
        <p
          aria-live="polite"
          className={`balance-activity__feedback ${
            allCorrectClassification && parseEurosToCents(balanceInput) === correctBalanceCents
              ? "balance-activity__feedback--ok"
              : "balance-activity__feedback--retry"
          }`}
        >
          {allCorrectClassification && parseEurosToCents(balanceInput) === correctBalanceCents
            ? `${labels?.right ?? "Certo! O saldo final é"} ${formatCents(correctBalanceCents)}.`
            : labels?.retry ??
              "Ainda não está certo. Revê as classificações e o cálculo do saldo (receitas menos despesas)."}
        </p>
      )}
    </div>
  );
}
