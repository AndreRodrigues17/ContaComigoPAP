import { useState } from "react";
import type { CompoundInterestActivityConfig } from "../../types";
import { calculateCompoundInterest, calculateSimpleInterest, estimateYearsToDouble } from "../../utils/financialMath";
import { formatCents, formatPercent, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import { LineChart } from "../LineChart";
import "../../styles/Estilo-atividades/CompoundInterestActivity.css";

type CompoundInterestActivityProps = {
  config: CompoundInterestActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Compara juro simples com juro composto para o mesmo capital, taxa e
 * prazo (com entrada mensal opcional). O aluno arrisca qual das duas
 * opções rende mais no fim antes de ver a tabela ano a ano e o gráfico.
 */
export function CompoundInterestActivity({ config, completed, onComplete }: CompoundInterestActivityProps) {
  const [guessInput, setGuessInput] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const monthlyContributionCents = config.monthlyContributionCents ?? 0;

  const simple = calculateSimpleInterest(
    config.capitalCents,
    config.ratePercent,
    config.years,
    monthlyContributionCents,
  );
  const compound = calculateCompoundInterest(
    config.capitalCents,
    config.ratePercent,
    config.years,
    monthlyContributionCents,
  );
  const differenceCents = compound.finalTotalCents - simple.finalTotalCents;
  const yearsToDouble = estimateYearsToDouble(config.ratePercent);

  const handleCalculate = (): void => {
    const parsedCents = parseEurosToCents(guessInput);
    if (parsedCents === null) {
      setError("Escreve um valor maior ou igual a zero, por exemplo 100 ou 100,00.");
      return;
    }
    setError(undefined);
    setRevealed(true);

    // Tolerância de 1 € para não penalizar pequenos erros de arredondamento na estimativa do aluno.
    const isCorrect = Math.abs(parsedCents - differenceCents) <= 100;
    setWasCorrect(isCorrect);
    if (isCorrect) onComplete(true);
  };

  const handleTryAgain = (): void => {
    setRevealed(false);
    setWasCorrect(false);
  };

  const xLabels = simple.yearByYear.map((row) => `Ano ${row.year}`);

  return (
    <div className="compound-interest-activity">
      <p className="compound-interest-activity__scenario">{config.scenarioLabel}</p>

      <dl className="compound-interest-activity__facts">
        <div>
          <dt>Capital inicial</dt>
          <dd>{formatCents(config.capitalCents)}</dd>
        </div>
        <div>
          <dt>Taxa de juro anual</dt>
          <dd>{formatPercent(config.ratePercent)}</dd>
        </div>
        <div>
          <dt>Prazo</dt>
          <dd>
            {config.years} ano{config.years === 1 ? "" : "s"}
          </dd>
        </div>
        {monthlyContributionCents > 0 && (
          <div>
            <dt>Reforço mensal</dt>
            <dd>{formatCents(monthlyContributionCents)}</dd>
          </div>
        )}
      </dl>

      {!completed && !revealed && (
        <div className="compound-interest-activity__guess">
          <EuroInput
            id="diferenca-juros"
            label="Quanto achas que o juro composto rende a mais do que o juro simples, no fim do prazo?"
            value={guessInput}
            onChange={(value) => {
              setGuessInput(value);
              setError(undefined);
            }}
            placeholder="0,00"
            errorMessage={error}
          />
          <button type="button" className="btn btn--primary" onClick={handleCalculate}>
            Calcular
          </button>
        </div>
      )}

      {(revealed || completed) && (
        <div className="compound-interest-activity__reveal" aria-live="polite">
          <p
            className={`compound-interest-activity__feedback ${
              wasCorrect || completed
                ? "compound-interest-activity__feedback--ok"
                : "compound-interest-activity__feedback--retry"
            }`}
          >
            {wasCorrect || completed
              ? `Certo! O juro composto rende ${formatCents(Math.abs(differenceCents))} a mais do que o juro simples ao fim de ${config.years} anos.`
              : "Ainda não é esse valor. Vê a tabela e o gráfico abaixo, e tenta de novo."}
          </p>

          <div className="compound-interest-activity__formula">
            <p className="compound-interest-activity__formula-title">A diferença:</p>
            <p className="compound-interest-activity__formula-text">
              No juro simples, os juros incidem sempre sobre o capital inicial. No juro composto, os juros de cada
              ano passam a fazer parte do capital do ano seguinte. Por isso rendem cada vez mais.
            </p>
            {yearsToDouble !== null && (
              <p className="compound-interest-activity__formula-text">
                Regra dos 72 (aproximação): a esta taxa, um capital duplicaria em cerca de{" "}
                {yearsToDouble.toLocaleString("pt-PT", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} anos.
              </p>
            )}
          </div>

          <LineChart
            title={`Juro simples e juro composto ao longo de ${config.years} anos`}
            xLabels={xLabels}
            series={[
              {
                id: "simples",
                label: "Juro simples",
                colorVar: "--color-secondary",
                dashArray: "6 4",
                markerShape: "square",
                points: simple.yearByYear.map((row) => ({
                  x: `Ano ${row.year}`,
                  y: row.totalCents,
                  displayValue: formatCents(row.totalCents),
                })),
              },
              {
                id: "composto",
                label: "Juro composto",
                colorVar: "--color-primary",
                markerShape: "circle",
                points: compound.yearByYear.map((row) => ({
                  x: `Ano ${row.year}`,
                  y: row.totalCents,
                  displayValue: formatCents(row.totalCents),
                })),
              },
            ]}
          />

          <table className="compound-interest-activity__table">
            <caption className="visually-hidden">Comparação ano a ano entre juro simples e juro composto</caption>
            <thead>
              <tr>
                <th scope="col">Ano</th>
                <th scope="col">Juro simples</th>
                <th scope="col">Juro composto</th>
              </tr>
            </thead>
            <tbody>
              {simple.yearByYear.map((row, index) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{formatCents(row.totalCents)}</td>
                  <td>{formatCents(compound.yearByYear[index].totalCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="compound-interest-activity__total">
            No fim do prazo: {formatCents(simple.finalTotalCents)} com juro simples e{" "}
            <strong>{formatCents(compound.finalTotalCents)}</strong> com juro composto.
          </p>

          {!completed && !wasCorrect && (
            <button type="button" className="btn btn--outline btn--sm" onClick={handleTryAgain}>
              Tentar outra vez
            </button>
          )}
        </div>
      )}
    </div>
  );
}
