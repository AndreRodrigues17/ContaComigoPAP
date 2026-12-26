import { useState } from "react";
import { TablePeriodSwitch, type TablePeriod } from "../TablePeriodSwitch";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { summarizeRows, YEAR_SUMMARY, MONTH_SUMMARY } from "../../../utils/tools/tableSummary";
import { LineChart } from "../../LineChart";
import type { LoanYearSummary } from "../../../utils/financialMath";
import { formatCents, formatPercent } from "../../../utils/money";
import { CREDIT_DEFAULT_INPUTS, calculateCreditTool, type CreditRawInputs, type CreditTermUnit } from "../../../utils/tools/creditTool";

/** Soma ano após ano o pago, os juros e o capital (valores "até aqui"). */
function accumulateYears(yearByYear: LoanYearSummary[]): LoanYearSummary[] {
  let paidCents = 0;
  let interestCents = 0;
  let principalCents = 0;
  return yearByYear.map((row) => {
    paidCents += row.paidCents;
    interestCents += row.interestCents;
    principalCents += row.principalCents;
    return { year: row.year, paidCents, interestCents, principalCents, remainingBalanceCents: row.remainingBalanceCents };
  });
}

/** Até este prazo, o gráfico mostra mês a mês (ano a ano teria só 1 ou 2 pontos). */
const CHART_MONTHLY_MAX_MONTHS = 24;

/**
 * Converte o prazo ao trocar de unidade, para o resultado não mudar
 * (5 anos → 60 meses). De meses para anos, se não der certo arredonda
 * ao ano mais próximo (18 meses → 2 anos), com mínimo de 1 ano.
 * Um prazo ainda inválido fica como está.
 */
function convertTerm(term: string, to: CreditTermUnit): string {
  const trimmed = term.trim();
  if (!/^\d+$/.test(trimmed)) return term;
  const value = Number(trimmed);
  if (value <= 0) return term;
  return to === "meses" ? String(value * 12) : String(Math.max(1, Math.round(value / 12)));
}

/**
 * Simulador de crédito: montante, taxa anual, prazo (meses ou anos) e
 * rendimento mensal opcional para a taxa de esforço. Reutiliza
 * `calculateLoanInstallment` (Fase 4/5, trata taxa 0 % sem alterações) e
 * `calculateEffortRate` (Fase 5), a mesma lógica da atividade "loan-simulator".
 */
export function CreditSimulator() {
  const [inputs, setInputs] = useState<CreditRawInputs>(CREDIT_DEFAULT_INPUTS);
  const outcome = calculateCreditTool(inputs);
  // Escolha da tabela feita pelo utilizador, guardada com o tipo de gráfico
  // em que foi feita (mês a mês ou ano a ano).
  const [tableChoice, setTableChoice] = useState<{ period: TablePeriod; chartByMonth: boolean } | null>(null);
  // Tabela anual com valores acumulados ("até aqui"): num resumo (anos 1, 10, 20…)
  // cada linha continua certa sozinha, sem depender dos anos que não aparecem.
  const cumulativeYears = accumulateYears(outcome.ok ? outcome.result.yearByYear : []);
  const table = summarizeRows(cumulativeYears, (row) => row.year, YEAR_SUMMARY);
  const monthTable = summarizeRows(outcome.ok ? outcome.result.schedule : [], (row) => row.month, MONTH_SUMMARY);
  const handleReset = (): void => {
    setInputs(CREDIT_DEFAULT_INPUTS);
    setTableChoice(null);
  };
  const handleTermUnitChange = (termUnit: CreditTermUnit): void =>
    setInputs((current) =>
      current.termUnit === termUnit ? current : { ...current, termUnit, term: convertTerm(current.term, termUnit) },
    );

  // Gráfico: mês a mês nos créditos curtos, ano a ano nos outros.
  const chartByMonth = outcome.ok && outcome.result.months <= CHART_MONTHLY_MAX_MONTHS;
  const chartRows = !outcome.ok
    ? []
    : chartByMonth
      ? outcome.result.schedule.map((row) => ({ label: `Mês ${row.month}`, interestCents: row.interestCents, principalCents: row.principalCents }))
      : outcome.result.yearByYear.map((row) => ({ label: `Ano ${row.year}`, interestCents: row.interestCents, principalCents: row.principalCents }));
  const chartPeriod = chartByMonth ? "mês" : "ano";

  // A tabela abre como o gráfico: em meses nos créditos até 24 meses, em anos
  // nos outros. Se o prazo passar de um lado para o outro, volta a acompanhar o gráfico.
  // Ao passar de um lado para o outro, esquece a escolha antiga (padrão do
  // React para ajustar estado durante a renderização).
  if (tableChoice !== null && tableChoice.chartByMonth !== chartByMonth) {
    setTableChoice(null);
  }
  const tablePeriod: TablePeriod =
    tableChoice !== null && tableChoice.chartByMonth === chartByMonth ? tableChoice.period : chartByMonth ? "meses" : "anos";
  const periodSwitch = (
    <TablePeriodSwitch
      name="credito-tabela"
      value={tablePeriod}
      onChange={(period) => setTableChoice({ period, chartByMonth })}
    />
  );

  const effortReference =
    outcome.ok && outcome.result.effortRatePercent !== null
      ? outcome.result.effortRatePercent <= 35
        ? "confortável (referência: até cerca de um terço do rendimento)"
        : "elevada (acima da referência habitual de cerca de um terço do rendimento)"
      : null;

  return (
    <ToolLayout
      onReset={handleReset}
      stickyResult={outcome.ok ? { label: "Prestação mensal", value: formatCents(outcome.result.paymentCents) } : undefined}
      formSection={
        <>
          <div className="tool-field-pair">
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
          </div>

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
            <TablePeriodSwitch
              name="credito-prazo-unidade"
              legend="Unidade do prazo:"
              value={inputs.termUnit}
              onChange={handleTermUnitChange}
            />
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
              title={`Juros e capital amortizado, ${chartPeriod} a ${chartPeriod}`}
              xLabels={chartRows.map((row) => row.label)}
              series={[
                {
                  id: "juros",
                  label: `Juros pagos no ${chartPeriod}`,
                  colorVar: "--color-secondary",
                  dashArray: "6 4",
                  markerShape: "square",
                  points: chartRows.map((row) => ({
                    x: row.label,
                    y: row.interestCents,
                    displayValue: formatCents(row.interestCents),
                  })),
                },
                {
                  id: "capital",
                  label: `Capital amortizado no ${chartPeriod}`,
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: chartRows.map((row) => ({
                    x: row.label,
                    y: row.principalCents,
                    displayValue: formatCents(row.principalCents),
                  })),
                },
              ]}
            />

            {tablePeriod === "anos" ? (
              <DataTable
                caption={table.isSummary ? "Amortização (resumo)" : "Amortização resumida, ano a ano"}
                toolbar={periodSwitch}
                columns={[
                  { id: "ano", header: "Ano" },
                  { id: "pago", header: "Total pago até aqui" },
                  { id: "juros", header: "Juros pagos até aqui" },
                  { id: "capital", header: "Capital amortizado até aqui" },
                  { id: "saldo", header: "Saldo em dívida" },
                ]}
                rows={table.rows.map((row) => ({
                  ano: row.year,
                  pago: formatCents(row.paidCents),
                  juros: formatCents(row.interestCents),
                  capital: formatCents(row.principalCents),
                  saldo: formatCents(row.remainingBalanceCents),
                }))}
              />
            ) : (
              <DataTable
                caption={monthTable.isSummary ? "Amortização (resumo)" : "Amortização, mês a mês"}
                toolbar={periodSwitch}
                columns={[
                  { id: "mes", header: "Mês" },
                  { id: "pago", header: "Prestação" },
                  { id: "juros", header: "Juros no mês" },
                  { id: "capital", header: "Capital amortizado" },
                  { id: "saldo", header: "Saldo em dívida" },
                ]}
                rows={monthTable.rows.map((row) => ({
                  mes: row.month,
                  pago: formatCents(row.paymentCents),
                  juros: formatCents(row.interestCents),
                  capital: formatCents(row.principalCents),
                  saldo: formatCents(row.remainingBalanceCents),
                }))}
              />
            )}
          </>
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche os valores para veres o resultado.
          </p>
        )
      }
      formulaSection={
        <FormulaBox
          formula={
            outcome.ok && outcome.result.ratePercent === 0
              ? "Com taxa 0 %: Prestação = Montante ÷ n, com n = número de meses."
              : "Prestação = Montante × i ÷ (1 − (1 + i)⁻ⁿ), com i = TAN ÷ 12 e n = número de meses (prestação constante, sistema francês). Com taxa 0 %, é só o montante dividido pelo número de meses."
          }
          example={
            outcome.ok
              ? `Neste exemplo: ${formatCents(outcome.result.principalCents)} a ${formatPercent(
                  outcome.result.ratePercent,
                )} ao ano, em ${outcome.result.months} ${outcome.result.months === 1 ? "mês" : "meses"}, dá uma prestação de ${formatCents(outcome.result.paymentCents)}.`
              : "Preenche os valores para veres o exemplo com os teus números."
          }
        />
      }
    />
  );
}
