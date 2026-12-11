import { useState } from "react";
import type { PayslipActivityConfig } from "../../types";
import { formatCents, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import "../../styles/Estilo-atividades/PayslipActivity.css";

type PayslipActivityProps = {
  config: PayslipActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Leitura de um recibo de vencimento fictício: o aluno tenta calcular o
 * total de descontos e o valor líquido a receber antes de ver o recibo
 * completo, linha a linha (bruto, cada desconto, subsídio se houver, líquido).
 */
export function PayslipActivity({ config, completed, onComplete }: PayslipActivityProps) {
  const [deductionsGuess, setDeductionsGuess] = useState("");
  const [netGuess, setNetGuess] = useState("");
  const [deductionsError, setDeductionsError] = useState<string | undefined>(undefined);
  const [netError, setNetError] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const totalDeductionsCents = config.deductions.reduce((sum, deduction) => sum + deduction.amountCents, 0);
  const allowanceCents = config.allowanceCents ?? 0;
  const netCents = config.grossCents - totalDeductionsCents + allowanceCents;

  const handleCalculate = (): void => {
    const parsedDeductions = parseEurosToCents(deductionsGuess);
    const parsedNet = parseEurosToCents(netGuess);
    let hasError = false;

    if (parsedDeductions === null) {
      setDeductionsError("Escreve um valor maior ou igual a zero, por exemplo 250 ou 250,00.");
      hasError = true;
    } else {
      setDeductionsError(undefined);
    }

    if (parsedNet === null) {
      setNetError("Escreve um valor maior ou igual a zero, por exemplo 900 ou 900,00.");
      hasError = true;
    } else {
      setNetError(undefined);
    }

    if (hasError || parsedDeductions === null || parsedNet === null) return;

    setRevealed(true);
    const isCorrect = parsedDeductions === totalDeductionsCents && parsedNet === netCents;
    setWasCorrect(isCorrect);
    if (isCorrect) onComplete(true);
  };

  const handleTryAgain = (): void => {
    setRevealed(false);
    setWasCorrect(false);
  };

  return (
    <div className="payslip-activity">
      <p className="payslip-activity__scenario">
        Recibo de vencimento de <strong>{config.employeeLabel}</strong> — {config.monthLabel}
      </p>

      <p className="payslip-activity__gross">
        Rendimento bruto: <strong>{formatCents(config.grossCents)}</strong>
      </p>

      {!completed && !revealed && (
        <div className="payslip-activity__guess">
          <EuroInput
            id="descontos-totais"
            label="Quanto achas que somam todos os descontos?"
            value={deductionsGuess}
            onChange={(value) => {
              setDeductionsGuess(value);
              setDeductionsError(undefined);
            }}
            placeholder="0,00"
            errorMessage={deductionsError}
          />
          <EuroInput
            id="valor-liquido"
            label="Quanto achas que vai receber ao certo (valor líquido)?"
            value={netGuess}
            onChange={(value) => {
              setNetGuess(value);
              setNetError(undefined);
            }}
            placeholder="0,00"
            errorMessage={netError}
          />
          <button type="button" className="btn btn--primary" onClick={handleCalculate}>
            Verificar
          </button>
        </div>
      )}

      {(revealed || completed) && (
        <div className="payslip-activity__reveal" aria-live="polite">
          <p
            className={`payslip-activity__feedback ${
              wasCorrect || completed ? "payslip-activity__feedback--ok" : "payslip-activity__feedback--retry"
            }`}
          >
            {wasCorrect || completed
              ? "Certo! É assim que se lê um recibo de vencimento."
              : "Ainda não está certo. Vê o recibo completo abaixo e tenta de novo."}
          </p>

          <table className="payslip-activity__table">
            <caption className="visually-hidden">Recibo de vencimento completo</caption>
            <thead>
              <tr>
                <th scope="col">Linha</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Rendimento bruto</td>
                <td>{formatCents(config.grossCents)}</td>
              </tr>
              {config.deductions.map((deduction) => (
                <tr key={deduction.id}>
                  <td>− {deduction.label}</td>
                  <td>− {formatCents(deduction.amountCents)}</td>
                </tr>
              ))}
              {allowanceCents > 0 && (
                <tr>
                  <td>+ Subsídio (não descontado)</td>
                  <td>+ {formatCents(allowanceCents)}</td>
                </tr>
              )}
              <tr className="payslip-activity__total-row">
                <td>Total de descontos</td>
                <td>{formatCents(totalDeductionsCents)}</td>
              </tr>
              <tr className="payslip-activity__total-row">
                <td>Valor líquido a receber</td>
                <td>{formatCents(netCents)}</td>
              </tr>
            </tbody>
          </table>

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
