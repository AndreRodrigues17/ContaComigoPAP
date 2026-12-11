import { useState } from "react";
import type { LoanSimulatorActivityConfig } from "../../types";
import { calculateEffortRate, calculateLoanInstallment } from "../../utils/financialMath";
import { formatCents, formatPercent, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import "../../styles/Estilo-atividades/LoanSimulatorActivity.css";

type LoanSimulatorActivityProps = {
  config: LoanSimulatorActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Simulador de prestação de um crédito: o aluno tenta calcular a prestação
 * mensal antes de ver a tabela de amortização resumida (sistema francês,
 * prestação constante), incluindo o caso de taxa 0 %.
 */
export function LoanSimulatorActivity({ config, completed, onComplete }: LoanSimulatorActivityProps) {
  const [guessInput, setGuessInput] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const { paymentCents, totalPaidCents, totalInterestCents, schedule } = calculateLoanInstallment(
    config.principalCents,
    config.annualRatePercent,
    config.months,
  );

  const effortRatePercent =
    config.netMonthlyIncomeCents !== undefined
      ? calculateEffortRate(paymentCents, config.netMonthlyIncomeCents)
      : null;

  const comparisonPaymentCents =
    config.comparisonAnnualRatePercent !== undefined
      ? calculateLoanInstallment(config.principalCents, config.comparisonAnnualRatePercent, config.months).paymentCents
      : null;

  // Mostra só algumas linhas da tabela (início, meio e fim) para não sobrecarregar o ecrã.
  const summaryRows = [
    schedule[0],
    schedule[Math.floor(schedule.length / 2)],
    schedule[schedule.length - 1],
  ].filter((row, index, all) => row !== undefined && all.findIndex((candidate) => candidate?.month === row.month) === index);

  const handleCalculate = (): void => {
    const parsedCents = parseEurosToCents(guessInput);
    if (parsedCents === null) {
      setError("Escreve um valor maior do que zero, por exemplo 200 ou 200,00.");
      return;
    }
    setError(undefined);
    setRevealed(true);

    // Tolerância de 1 € para não penalizar pequenos erros de arredondamento na estimativa do aluno.
    const isCorrect = Math.abs(parsedCents - paymentCents) <= 100;
    setWasCorrect(isCorrect);
    if (isCorrect) onComplete(true);
  };

  const handleTryAgain = (): void => {
    setRevealed(false);
    setWasCorrect(false);
  };

  return (
    <div className="loan-simulator-activity">
      <p className="loan-simulator-activity__scenario">{config.loanLabel}</p>

      <dl className="loan-simulator-activity__facts">
        <div>
          <dt>Montante do crédito</dt>
          <dd>{formatCents(config.principalCents)}</dd>
        </div>
        <div>
          <dt>Taxa de juro anual (TAN)</dt>
          <dd>{formatPercent(config.annualRatePercent)}</dd>
        </div>
        <div>
          <dt>Prazo</dt>
          <dd>{config.months} meses</dd>
        </div>
        {config.downPaymentCents !== undefined && (
          <div>
            <dt>Entrada</dt>
            <dd>{formatCents(config.downPaymentCents)}</dd>
          </div>
        )}
      </dl>

      {!completed && !revealed && (
        <div className="loan-simulator-activity__guess">
          <EuroInput
            id="prestacao-mensal"
            label="Quanto achas que vai custar a prestação mensal?"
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
        <div className="loan-simulator-activity__reveal" aria-live="polite">
          <p
            className={`loan-simulator-activity__feedback ${
              wasCorrect || completed
                ? "loan-simulator-activity__feedback--ok"
                : "loan-simulator-activity__feedback--retry"
            }`}
          >
            {wasCorrect || completed
              ? `Certo! A prestação mensal é ${formatCents(paymentCents)}.`
              : "Ainda não é esse valor. Vê o resumo abaixo e tenta de novo."}
          </p>

          <table className="loan-simulator-activity__table">
            <caption className="visually-hidden">Resumo da amortização do crédito (início, meio e fim)</caption>
            <thead>
              <tr>
                <th scope="col">Mês</th>
                <th scope="col">Prestação</th>
                <th scope="col">Juro</th>
                <th scope="col">Capital pago</th>
                <th scope="col">Saldo em dívida</th>
              </tr>
            </thead>
            <tbody>
              {summaryRows.map(
                (row) =>
                  row !== undefined && (
                    <tr key={row.month}>
                      <td>{row.month}</td>
                      <td>{formatCents(row.paymentCents)}</td>
                      <td>{formatCents(row.interestCents)}</td>
                      <td>{formatCents(row.principalCents)}</td>
                      <td>{formatCents(row.remainingBalanceCents)}</td>
                    </tr>
                  ),
              )}
            </tbody>
          </table>

          <dl className="loan-simulator-activity__totals">
            <div>
              <dt>Total pago no fim do crédito</dt>
              <dd>{formatCents(totalPaidCents)}</dd>
            </div>
            <div>
              <dt>Total de juros pagos</dt>
              <dd>{formatCents(totalInterestCents)}</dd>
            </div>
            {effortRatePercent !== null && (
              <div>
                <dt>Taxa de esforço</dt>
                <dd>{formatPercent(effortRatePercent)}</dd>
              </div>
            )}
          </dl>

          {comparisonPaymentCents !== null && config.comparisonAnnualRatePercent !== undefined && (
            <p className="loan-simulator-activity__comparison">
              Se a taxa de juro anual subisse para {formatPercent(config.comparisonAnnualRatePercent)}, a prestação
              mensal passaria de {formatCents(paymentCents)} para <strong>{formatCents(comparisonPaymentCents)}</strong>{" "}
              (mais {formatCents(comparisonPaymentCents - paymentCents)} por mês).
            </p>
          )}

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
