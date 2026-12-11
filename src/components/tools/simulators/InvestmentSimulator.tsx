import { useState } from "react";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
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
  const handleReset = (): void => setInputs(INVESTMENT_DEFAULT_INPUTS);

  return (
    <ToolLayout
      onReset={handleReset}
      disclaimerExtraText="Os retornos apresentados são hipotéticos; rendimentos passados não garantem resultados futuros. Isto não é uma recomendação de investimento nem de qualquer produto financeiro."
      formSection={
        <>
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
            label="Entrada mensal"
            value={inputs.monthlyContribution}
            onChange={(value) => setInputs((current) => ({ ...current, monthlyContribution: value }))}
            errorMessage={!outcome.ok ? outcome.errors.monthlyContribution : undefined}
            placeholder="100,00"
          />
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
                { id: "investido", label: "Total investido", value: formatCents(outcome.result.totalContributedCents) },
                { id: "ganho", label: "Ganho estimado", value: formatCents(outcome.result.gainCents) },
                { id: "impacto-comissao", label: "Impacto das comissões", value: formatCents(outcome.result.feesImpactCents), tone: "warning" },
              ]}
            />

            <LineChart
              title="Evolução do investimento, com e sem comissões"
              xLabels={outcome.result.yearByYearWithFees.map((row) => `Ano ${row.year}`)}
              series={[
                {
                  id: "sem-comissao",
                  label: "Sem comissões",
                  colorVar: "--color-secondary",
                  dashArray: "6 4",
                  markerShape: "square",
                  points: outcome.result.yearByYearWithoutFees.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.totalCents,
                    displayValue: formatCents(row.totalCents),
                  })),
                },
                {
                  id: "com-comissao",
                  label: "Com comissões",
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: outcome.result.yearByYearWithFees.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.totalCents,
                    displayValue: formatCents(row.totalCents),
                  })),
                },
              ]}
            />

            <DataTable
              caption="Evolução do investimento, ano a ano (com comissões)"
              columns={[
                { id: "ano", header: "Ano" },
                { id: "entradas", header: "Entradas no ano" },
                { id: "juros", header: "Retorno no ano" },
                { id: "total", header: "Total acumulado" },
              ]}
              rows={outcome.result.yearByYearWithFees.map((row) => ({
                ano: row.year,
                entradas: formatCents(row.contributionsCents),
                juros: formatCents(row.interestCents),
                total: formatCents(row.totalCents),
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
          formula="Retorno líquido = Retorno bruto − Comissão anual · Valor real = Valor nominal ÷ (1 + inflação) ^ anos"
          example={
            outcome.ok
              ? `Neste exemplo, uma comissão de ${formatPercent(outcome.result.annualFeePercent)} ao ano reduz o valor final em cerca de ${formatCents(
                  outcome.result.feesImpactCents,
                )} ao fim de ${outcome.result.years} anos.`
              : "Preenche os valores para ver o exemplo com os teus números."
          }
        />
      }
    />
  );
}
