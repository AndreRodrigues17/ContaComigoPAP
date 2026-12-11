import { useState } from "react";
import type { SimpleInterestActivityConfig } from "../../types";
import { calculateSimpleInterest } from "../../utils/financialMath";
import { formatCents, formatPercent, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import "../../styles/Estilo-atividades/SimpleInterestActivity.css";

type SimpleInterestActivityProps = {
  config: SimpleInterestActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Calculadora guiada de juro simples: o aluno tenta calcular o total de
 * juros ganhos ao fim do prazo antes de ver a fórmula passo a passo e a
 * tabela ano a ano. Juro simples = capital × taxa × anos (a taxa entra
 * como fração, ex.: 5 % = 0,05).
 */
export function SimpleInterestActivity({ config, completed, onComplete }: SimpleInterestActivityProps) {
  const [guess, setGuess] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const { yearByYear, totalInterestCents, finalTotalCents } = calculateSimpleInterest(
    config.capitalCents,
    config.ratePercent,
    config.years,
  );

  const handleCalculate = (): void => {
    const parsedCents = parseEurosToCents(guess);
    if (parsedCents === null) {
      setError("Escreve um valor maior ou igual a zero, por exemplo 30 ou 30,00.");
      return;
    }
    setError(undefined);
    setRevealed(true);

    const isCorrect = parsedCents === totalInterestCents;
    setWasCorrect(isCorrect);
    if (isCorrect) onComplete(true);
  };

  const handleTryAgain = (): void => {
    setRevealed(false);
    setWasCorrect(false);
  };

  return (
    <div className="simple-interest-activity">
      <p className="simple-interest-activity__scenario">{config.scenarioLabel}</p>

      <dl className="simple-interest-activity__facts">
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
      </dl>

      {!completed && !revealed && (
        <div className="simple-interest-activity__guess">
          <EuroInput
            id="juros-totais"
            label={`Quanto juro achas que se ganha ao fim de ${config.years} ano${config.years === 1 ? "" : "s"}?`}
            value={guess}
            onChange={(value) => {
              setGuess(value);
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
        <div className="simple-interest-activity__reveal" aria-live="polite">
          <p
            className={`simple-interest-activity__feedback ${
              wasCorrect || completed
                ? "simple-interest-activity__feedback--ok"
                : "simple-interest-activity__feedback--retry"
            }`}
          >
            {wasCorrect || completed
              ? `Certo! Ao fim de ${config.years} ano${config.years === 1 ? "" : "s"} ganhas ${formatCents(totalInterestCents)} de juros.`
              : "Ainda não é esse o valor. Vê a fórmula e a tabela abaixo, e tenta de novo."}
          </p>

          <div className="simple-interest-activity__formula">
            <p className="simple-interest-activity__formula-title">Como se calcula:</p>
            <p className="simple-interest-activity__formula-text">
              Juro simples = Capital × Taxa × Anos
            </p>
            <p className="simple-interest-activity__formula-text">
              {formatCents(config.capitalCents)} × {formatPercent(config.ratePercent)} × {config.years} ={" "}
              {formatCents(totalInterestCents)} de juros no total
            </p>
          </div>

          <table className="simple-interest-activity__table">
            <caption className="visually-hidden">Evolução do capital com juro simples, ano a ano</caption>
            <thead>
              <tr>
                <th scope="col">Ano</th>
                <th scope="col">Juro acumulado</th>
                <th scope="col">Total (capital + juro)</th>
              </tr>
            </thead>
            <tbody>
              {yearByYear.map((row) => (
                <tr key={row.year}>
                  <td>{row.year}</td>
                  <td>{formatCents(row.interestCents)}</td>
                  <td>{formatCents(row.totalCents)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="simple-interest-activity__total">
            No fim do prazo ficas com <strong>{formatCents(finalTotalCents)}</strong>.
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
