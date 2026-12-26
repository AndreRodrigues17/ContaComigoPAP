import { useState } from "react";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { summarizeRows, YEAR_SUMMARY } from "../../../utils/tools/tableSummary";
import { buildCompoundSummary } from "../../../utils/tools/compoundInterestTool";
import { LineChart } from "../../LineChart";
import { formatCents, formatPercent } from "../../../utils/money";
import {
  INVESTMENT_DEFAULT_INPUTS,
  calculateInvestmentTool,
  type InvestmentRawInputs,
} from "../../../utils/tools/investmentTool";

/**
 * Simulador de investimento: valor inicial, entrada mensal, retorno anual
 * hipotético, prazo, comissão anual e inflação opcional. Reutiliza
 * `calculateCompoundInterest` (Fase 5) e `calculateRealValue` (Fase 6) —
 * a mesma abordagem das atividades "retirement-sim" e "fees-impact" dos
 * percursos de Adultos, aqui combinadas num simulador de uso livre.
 */
export function InvestmentSimulator() {
  const [inputs, setInputs] = useState<InvestmentRawInputs>(INVESTMENT_DEFAULT_INPUTS);
  const outcome = calculateInvestmentTool(inputs);
  // Valores acumulados (como nos Juros compostos): num resumo, cada linha continua certa sozinha.
  const cumulativeRows = outcome.ok
    ? buildCompoundSummary(
        outcome.result.initialAmountCents,
        outcome.result.monthlyContributionCents,
        outcome.result.yearByYearWithFees,
      )
    : [];
  const table = summarizeRows(cumulativeRows, (row) => row.year, YEAR_SUMMARY);
  // Sem comissão, as duas linhas do gráfico seriam iguais: mostra-se só uma.
  const hasFees = outcome.ok && outcome.result.feesImpactCents > 0;
  const handleReset = (): void => setInputs(INVESTMENT_DEFAULT_INPUTS);

  return (
    <ToolLayout
      onReset={handleReset}
      stickyResult={outcome.ok ? { label: "Valor final", value: formatCents(outcome.result.finalWithFeesCents) } : undefined}
      disclaimerExtraText="Os retornos apresentados são hipotéticos; rendimentos passados não garantem resultados futuros. Isto não é uma recomendação de investimento nem de qualquer produto financeiro."
      formSection={
        <>
          <div className="tool-field-pair">
          <EuroInput
            id="investimento-inicial"
            label="Valor inicial"
            value={inputs.initialAmount}
            onChange={(value) => setInputs((current) => ({ ...current, initialAmount: value }))}
            errorMessage={!outcome.ok ? outcome.errors.initialAmount : undefined}
            placeholder="5000,00"
          />
          <EuroInput
            id="investimento-entrada-mensal"
            label="Reforço mensal"
            value={inputs.monthlyContribution}
            onChange={(value) => setInputs((current) => ({ ...current, monthlyContribution: value }))}
            errorMessage={!outcome.ok ? outcome.errors.monthlyContribution : undefined}
            placeholder="100,00"
          />
          </div>
          <div className="tool-field-pair">
          <NumberField
            id="investimento-retorno"
            label="Retorno anual hipotético"
            unit="%"
            value={inputs.annualReturnPercent}
            onChange={(value) => setInputs((current) => ({ ...current, annualReturnPercent: value }))}
            errorMessage={!outcome.ok ? outcome.errors.annualReturnPercent : undefined}
            placeholder="6"
          />
          <NumberField
            id="investimento-prazo"
            label="Prazo"
            unit="anos"
            value={inputs.years}
            onChange={(value) => setInputs((current) => ({ ...current, years: value }))}
            errorMessage={!outcome.ok ? outcome.errors.years : undefined}
            placeholder="20"
            helpText="Entre 1 e 80 anos."
          />
          </div>
          <div className="tool-field-pair">
          <NumberField
            id="investimento-comissao"
            label="Comissão anual"
            unit="%"
            value={inputs.annualFeePercent}
            onChange={(value) => setInputs((current) => ({ ...current, annualFeePercent: value }))}
            errorMessage={!outcome.ok ? outcome.errors.annualFeePercent : undefined}
            placeholder="1"
          />
          <NumberField
            id="investimento-inflacao"
            label="Inflação anual (opcional)"
            unit="%"
            value={inputs.annualInflationPercent}
            onChange={(value) => setInputs((current) => ({ ...current, annualInflationPercent: value }))}
            errorMessage={!outcome.ok ? outcome.errors.annualInflationPercent : undefined}
            placeholder="2"
          />
          </div>
        </>
      }
      resultsSection={
        outcome.ok ? (
          <>
            <ResultSummary
              title="Resultado"
              items={[
                { id: "final-nominal", label: "Valor final nominal", value: formatCents(outcome.result.finalWithFeesCents), emphasis: true },
                { id: "final-real", label: "Valor final real (poder de compra de hoje)", value: formatCents(outcome.result.realFinalCents) },
                { id: "investido", label: "Total que puseste", value: formatCents(outcome.result.totalContributedCents) },
                { id: "ganho", label: "Ganho estimado", value: formatCents(outcome.result.gainCents) },
                {
                  id: "impacto-comissao",
                  label: "Impacto das comissões",
                  value: formatCents(outcome.result.feesImpactCents),
                  // Sem comissão, sem símbolo de aviso.
                  tone: outcome.result.feesImpactCents > 0 ? "warning" : "neutral",
                },
              ]}
            />

            <LineChart
              title={hasFees ? "Evolução do investimento, com e sem comissões" : "Evolução do investimento"}
              xLabels={outcome.result.yearByYearWithFees.map((row) => `Ano ${row.year}`)}
              series={[
                ...(hasFees
                  ? [
                {
                  id: "sem-comissao",
                  label: "Sem comissões",
                  colorVar: "--color-secondary",
                  dashArray: "6 4",
                  markerShape: "square" as const,
                  points: outcome.result.yearByYearWithoutFees.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.totalCents,
                    displayValue: formatCents(row.totalCents),
                  })),
                },
                    ]
                  : []),
                {
                  id: "com-comissao",
                  label: hasFees ? "Com comissões" : "Valor do investimento",
                  colorVar: "--color-primary",
                  markerShape: "circle" as const,
                  points: outcome.result.yearByYearWithFees.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.totalCents,
                    displayValue: formatCents(row.totalCents),
                  })),
                },
              ]}
            />

            <DataTable
              caption={table.isSummary ? "Evolução do investimento com comissões (resumo)" : "Evolução do investimento, ano a ano (com comissões)"}
              columns={[
                { id: "ano", header: "Ano" },
                { id: "colocado", header: "Total que puseste" },
                { id: "ganho", header: "Ganho acumulado" },
                { id: "total", header: "Total" },
              ]}
              rows={table.rows.map((row) => ({
                ano: row.year,
                colocado: formatCents(row.placedCents),
                ganho: formatCents(row.interestCents),
                total: formatCents(row.totalCents),
              }))}
            />
          </>
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche os valores para veres o resultado.
          </p>
        )
      }
      formulaSection={
        <FormulaBox
          formula="Retorno líquido = Retorno bruto − Comissão anual · Valor real = Valor nominal ÷ (1 + inflação) ^ anos"
          example={
            outcome.ok
              ? outcome.result.feesImpactCents === 0
                ? `Neste exemplo, sem comissão, o valor final não é reduzido ao fim de ${outcome.result.years} ${outcome.result.years === 1 ? "ano" : "anos"}.`
                : `Neste exemplo, uma comissão de ${formatPercent(outcome.result.annualFeePercent)} ao ano reduz o valor final em cerca de ${formatCents(
                    outcome.result.feesImpactCents,
                  )} ao fim de ${outcome.result.years} ${outcome.result.years === 1 ? "ano" : "anos"}.`
              : "Preenche os valores para veres o exemplo com os teus números."
          }
        />
      }
    />
  );
}
