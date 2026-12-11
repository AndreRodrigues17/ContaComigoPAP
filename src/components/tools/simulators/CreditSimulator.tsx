import { useState } from "react";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { LineChart } from "../../LineChart";
import { formatCents, formatPercent } from "../../../utils/money";
import { CREDIT_DEFAULT_INPUTS, calculateCreditTool, type CreditRawInputs, type CreditTermUnit } from "../../../utils/tools/creditTool";

/**
 * Simulador de crédito: montante, taxa anual, prazo (meses ou anos) e
 * rendimento mensal opcional para a taxa de esforço. Reutiliza
 * `calculateLoanInstallment` (Fase 4/5, trata taxa 0 % sem alterações) e
 * `calculateEffortRate` (Fase 5), a mesma lógica da atividade "loan-simulator".
 */
export function CreditSimulator() {
  const [inputs, setInputs] = useState<CreditRawInputs>(CREDIT_DEFAULT_INPUTS);
  const outcome = calculateCreditTool(inputs);
  const handleReset = (): void => setInputs(CREDIT_DEFAULT_INPUTS);

  const effortReference =
    outcome.ok && outcome.result.effortRatePercent !== null
      ? outcome.result.effortRatePercent <= 35
        ? "confortável (referência: até cerca de um terço do rendimento)"
        : "elevada (acima da referência habitual de cerca de um terço do rendimento)"
      : null;

  return (
    <ToolLayout
      onReset={handleReset}
      formSection={
        <>
          <EuroInput
            id="credito-montante"
            label="Montante"
            value={inputs.principal}
            onChange={(value) => setInputs((current) => ({ ...current, principal: value }))}
            errorMessage={!outcome.ok ? outcome.errors.principal : undefined}
            placeholder="10000,00"
          />
          <NumberField
            id="credito-taxa"
            label="Taxa de juro anual (TAN)"
            unit="%"
            value={inputs.ratePercent}
            onChange={(value) => setInputs((current) => ({ ...current, ratePercent: value }))}
            errorMessage={!outcome.ok ? outcome.errors.ratePercent : undefined}
            placeholder="7"
            helpText="0% também é um valor válido."
          />

          <div className="tool-term-group">
            <NumberField
              id="credito-prazo"
              label="Prazo"
              unit={inputs.termUnit}
              value={inputs.term}
              onChange={(value) => setInputs((current) => ({ ...current, term: value }))}
              errorMessage={!outcome.ok ? outcome.errors.term : undefined}
              placeholder="5"
            />
            <fieldset className="tool-mode-switch">
              <legend>Unidade do prazo</legend>
              <div className="tool-mode-switch__options">
                <label className="tool-mode-switch__option">
                  <input
                    type="radio"
                    name="credito-prazo-unidade"
                    checked={inputs.termUnit === "anos"}
                    onChange={() => setInputs((current) => ({ ...current, termUnit: "anos" as CreditTermUnit }))}
                  />
                  Anos
                </label>
                <label className="tool-mode-switch__option">
                  <input
                    type="radio"
                    name="credito-prazo-unidade"
                    checked={inputs.termUnit === "meses"}
                    onChange={() => setInputs((current) => ({ ...current, termUnit: "meses" as CreditTermUnit }))}
                  />
                  Meses
                </label>
              </div>
            </fieldset>
          </div>

          <EuroInput
            id="credito-rendimento"
            label="Rendimento mensal (opcional, para a taxa de esforço)"
            value={inputs.monthlyIncome}
            onChange={(value) => setInputs((current) => ({ ...current, monthlyIncome: value }))}
            errorMessage={!outcome.ok ? outcome.errors.monthlyIncome : undefined}
            placeholder="1400,00"
          />
        </>
      }
      resultsSection={
        outcome.ok ? (
          <>
            <ResultSummary
              title="Resultado"
              items={[
                { id: "prestacao", label: "Prestação mensal", value: formatCents(outcome.result.paymentCents), emphasis: true },
                { id: "total-pago", label: "Total pago", value: formatCents(outcome.result.totalPaidCents) },
                { id: "juros", label: "Total de juros", value: formatCents(outcome.result.totalInterestCents) },
                ...(outcome.result.effortRatePercent !== null
                  ? [
                      {
                        id: "esforco",
                        label: "Taxa de esforço",
                        value: formatPercent(outcome.result.effortRatePercent),
                        tone: (outcome.result.effortRatePercent > 35 ? "warning" : "positive") as "warning" | "positive",
                      },
                    ]
                  : []),
              ]}
            >
              {effortReference !== null && <p className="tool-budget-reference">Taxa de esforço {effortReference}.</p>}
            </ResultSummary>

            <LineChart
              title="Juros vs. capital amortizado, ano a ano"
              xLabels={outcome.result.yearByYear.map((row) => `Ano ${row.year}`)}
              series={[
                {
                  id: "juros",
                  label: "Juros pagos no ano",
                  colorVar: "--color-secondary",
                  dashArray: "6 4",
                  markerShape: "square",
                  points: outcome.result.yearByYear.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.interestCents,
                    displayValue: formatCents(row.interestCents),
                  })),
                },
                {
                  id: "capital",
                  label: "Capital amortizado no ano",
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: outcome.result.yearByYear.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.principalCents,
                    displayValue: formatCents(row.principalCents),
                  })),
                },
              ]}
            />

            <DataTable
              caption="Amortização resumida, ano a ano"
              columns={[
                { id: "ano", header: "Ano" },
                { id: "pago", header: "Pago no ano" },
                { id: "juros", header: "Juros no ano" },
                { id: "capital", header: "Capital amortizado" },
                { id: "saldo", header: "Saldo em dívida" },
              ]}
              rows={outcome.result.yearByYear.map((row) => ({
                ano: row.year,
                pago: formatCents(row.paidCents),
                juros: formatCents(row.interestCents),
                capital: formatCents(row.principalCents),
                saldo: formatCents(row.remainingBalanceCents),
              }))}
            />
          </>
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche os valores à esquerda para veres o resultado.
          </p>
        )
      }
      formulaSection={
        <FormulaBox
          formula="Prestação constante (sistema francês); com taxa 0%, é só o montante dividido pelo número de meses."
          example={
            outcome.ok
              ? `Neste exemplo: ${formatCents(outcome.result.principalCents)} a ${formatPercent(
                  outcome.result.ratePercent,
                )} ao ano, em ${outcome.result.months} meses, dá uma prestação de ${formatCents(outcome.result.paymentCents)}.`
              : "Preenche os valores para ver o exemplo com os teus números."
          }
        />
      }
    />
  );
}
