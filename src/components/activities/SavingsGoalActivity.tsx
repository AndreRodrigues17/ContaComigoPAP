import { useMemo, useState } from "react";
import type { SavingsGoalActivityConfig } from "../../types";
import { formatCents, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import { ProgressBar } from "../ProgressBar";
import "../../styles/Estilo-atividades/SavingsGoalActivity.css";

type SavingsGoalActivityProps = {
  config: SavingsGoalActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Planeador de um objetivo de poupança: o aluno escolhe quanto poupar por
 * período (semana, por padrão — ou mês, quando `periodLabel: "mês"`, usado
 * no fundo de emergência de Adultos) e vê quanto tempo demora a atingir o
 * objetivo, com uma tabela período a período. Valida valores inválidos
 * (vazio, zero, negativos).
 */
export function SavingsGoalActivity({ config, completed, onComplete }: SavingsGoalActivityProps) {
  const period = config.periodLabel ?? "semana";
  const periodPlural = period === "mês" ? "meses" : "semanas";
  const periodCapitalized = period === "mês" ? "Mês" : "Semana";

  const [periodicInput, setPeriodicInput] = useState("");
  const [confirmedPeriodicCents, setConfirmedPeriodicCents] = useState<number | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);

  const periodsNeeded = useMemo(() => {
    if (confirmedPeriodicCents === null || confirmedPeriodicCents <= 0) return 0;
    return Math.ceil(config.goalCents / confirmedPeriodicCents);
  }, [confirmedPeriodicCents, config.goalCents]);

  const periodicRows = useMemo(() => {
    if (confirmedPeriodicCents === null) return [];
    const rows: { period: number; savedCents: number }[] = [];
    let accumulated = 0;
    for (let periodIndex = 1; periodIndex <= periodsNeeded; periodIndex += 1) {
      accumulated = Math.min(accumulated + confirmedPeriodicCents, config.goalCents);
      rows.push({ period: periodIndex, savedCents: accumulated });
    }
    return rows;
  }, [confirmedPeriodicCents, periodsNeeded, config.goalCents]);

  const handleCalculate = (): void => {
    const parsed = parseEurosToCents(periodicInput);
    if (parsed === null || parsed <= 0) {
      setError("Escreve um valor maior do que zero, por exemplo 5 ou 7,50.");
      setConfirmedPeriodicCents(null);
      return;
    }
    setError(undefined);
    setConfirmedPeriodicCents(parsed);
    onComplete(true);
  };

  const handlePreset = (cents: number): void => {
    setPeriodicInput((cents / 100).toString().replace(".", ","));
    setError(undefined);
    setConfirmedPeriodicCents(cents);
    onComplete(true);
  };

  return (
    <div className="savings-goal-activity">
      <p className="savings-goal-activity__goal">
        Objetivo: <strong>{config.goalLabel}</strong> — {formatCents(config.goalCents)}
      </p>

      <div className="savings-goal-activity__suggestions">
        <p className="savings-goal-activity__suggestions-label">Valores sugeridos por {period}:</p>
        <div className="savings-goal-activity__suggestions-buttons">
          {config.suggestedWeeklyCents.map((cents) => (
            <button
              key={cents}
              type="button"
              className="btn btn--outline btn--sm"
              onClick={() => handlePreset(cents)}
              disabled={completed}
            >
              {formatCents(cents)} / {period}
            </button>
          ))}
        </div>
      </div>

      <div className="savings-goal-activity__custom">
        <EuroInput
          id="poupanca-periodica"
          label={`Ou escolhe o teu próprio valor por ${period}`}
          value={periodicInput}
          onChange={(value) => {
            setPeriodicInput(value);
            setError(undefined);
          }}
          placeholder="5,00"
          errorMessage={error}
          disabled={completed}
        />
        {!completed && (
          <button type="button" className="btn btn--primary" onClick={handleCalculate}>
            Calcular
          </button>
        )}
      </div>

      {confirmedPeriodicCents !== null && confirmedPeriodicCents > 0 && (
        <div className="savings-goal-activity__result" aria-live="polite">
          <ProgressBar
            value={0}
            max={periodsNeeded}
            label={`${periodCapitalized}s necessárias para atingir o objetivo`}
            displayText={`Com ${formatCents(confirmedPeriodicCents)} por ${period}, precisas de ${periodsNeeded} ${
              periodsNeeded === 1 ? period : periodPlural
            }.`}
          />

          <table className="savings-goal-activity__table">
            <caption className="visually-hidden">Poupança acumulada, {period} a {period}</caption>
            <thead>
              <tr>
                <th scope="col">{periodCapitalized}</th>
                <th scope="col">Total guardado</th>
              </tr>
            </thead>
            <tbody>
              {periodicRows.map((row) => (
                <tr key={row.period}>
                  <td>{row.period}</td>
                  <td>{formatCents(row.savedCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
