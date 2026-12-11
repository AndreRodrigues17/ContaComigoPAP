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
  COMPOUND_INTEREST_DEFAULT_INPUTS,
  calculateCompoundInterestTool,
  type CompoundInterestRawInputs,
  type CompoundingFrequency,
} from "../../../utils/tools/compoundInterestTool";

/**
 * Simulador de juro composto, com entrada mensal e frequência de
 * capitalização opcionais. Reutiliza `calculateCompoundInterest`
 * (Fase 5, com frequência anual ou mensal). A comparação com o juro
 * simples saiu desta ferramenta: o juro simples tem o seu próprio
 * simulador ("Juros simples").
 */
export function CompoundInterestSimulator() {
  const [inputs, setInputs] = useState<CompoundInterestRawInputs>(COMPOUND_INTEREST_DEFAULT_INPUTS);
  const outcome = calculateCompoundInterestTool(inputs);
  const handleReset = (): void => setInputs(COMPOUND_INTEREST_DEFAULT_INPUTS);

  return (
    <ToolLayout
      onReset={handleReset}
      formSection={
        <>
          <EuroInput
            id="juros-compostos-capital"
            label="Capital inicial"
            value={inputs.capital}
            onChange={(value) => setInputs((current) => ({ ...current, capital: value }))}
            errorMessage={!outcome.ok ? outcome.errors.capital : undefined}
            placeholder="1000,00"
          />
          <NumberField
            id="juros-compostos-taxa"
            label="Taxa de juro anual"
            unit="%"
            value={inputs.ratePercent}
            onChange={(value) => setInputs((current) => ({ ...current, ratePercent: value }))}
            errorMessage={!outcome.ok ? outcome.errors.ratePercent : undefined}
            placeholder="5"
          />
          <NumberField
            id="juros-compostos-prazo"
            label="Prazo"
            unit="anos"
            value={inputs.years}
            onChange={(value) => setInputs((current) => ({ ...current, years: value }))}
            errorMessage={!outcome.ok ? outcome.errors.years : undefined}
            placeholder="10"
            helpText="Entre 1 e 100 anos."
          />
          <EuroInput
            id="juros-compostos-entrada-mensal"
            label="Entrada mensal (opcional)"
            value={inputs.monthlyContribution}
            onChange={(value) => setInputs((current) => ({ ...current, monthlyContribution: value }))}
            errorMessage={!outcome.ok ? outcome.errors.monthlyContribution : undefined}
            placeholder="0,00"
          />

          <fieldset className="tool-mode-switch">
            <legend>Frequência de capitalização</legend>
            <div className="tool-mode-switch__options">
              <label className="tool-mode-switch__option">
                <input
                  type="radio"
                  name="frequencia-capitalizacao"
                  checked={inputs.frequency === "annual"}
                  onChange={() => setInputs((current) => ({ ...current, frequency: "annual" as CompoundingFrequency }))}
                />
                Anual
              </label>
              <label className="tool-mode-switch__option">
                <input
                  type="radio"
                  name="frequencia-capitalizacao"
                  checked={inputs.frequency === "monthly"}
                  onChange={() => setInputs((current) => ({ ...current, frequency: "monthly" as CompoundingFrequency }))}
                />
                Mensal
              </label>
            </div>
          </fieldset>
        </>
      }
      resultsSection={
        outcome.ok ? (
          <>
            <ResultSummary
              title="Resultado"
              items={[
                { id: "final", label: "Valor final", value: formatCents(outcome.result.finalTotalCents), emphasis: true },
                { id: "investido", label: "Total investido", value: formatCents(outcome.result.totalContributedCents) },
                { id: "juros", label: "Juros ganhos", value: formatCents(outcome.result.totalInterestCents) },
              ]}
            />
            <LineChart
              title="Evolução do total com juro composto ao longo do prazo"
              xLabels={outcome.result.yearByYear.map((row) => `Ano ${row.year}`)}
              series={[
                {
                  id: "composto",
                  label: "Juro composto",
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: outcome.result.yearByYear.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.totalCents,
                    displayValue: formatCents(row.totalCents),
                  })),
                },
              ]}
            />
            {/* Resumo acumulado no formato "Ano | Dinheiro colocado | Juros
                ganhos | Total" (só juro composto). */}
            <DataTable
              caption="Dinheiro colocado, juros ganhos e total, ano a ano com juro composto"
              columns={[
                { id: "ano", header: "Ano" },
                { id: "colocado", header: "Dinheiro colocado" },
                { id: "ganhos", header: "Juros ganhos" },
                { id: "total", header: "Total" },
              ]}
              rows={outcome.result.summary.map((row) => ({
                ano: row.year,
                colocado: formatCents(row.placedCents),
                ganhos: formatCents(row.interestCents),
                total: formatCents(row.totalCents),
              }))}
            />
            <DataTable
              caption="Evolução ano a ano com juro composto"
              columns={[
                { id: "ano", header: "Ano" },
                { id: "entradas", header: "Entradas no ano" },
                { id: "juros", header: "Juro no ano" },
                { id: "total", header: "Total acumulado" },
              ]}
              rows={outcome.result.yearByYear.map((row) => ({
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
          formula="A cada período, os juros incidem sobre capital + juros já acumulados (não só sobre o capital inicial)."
          example={
            outcome.ok
              ? `Neste exemplo, a ${formatPercent(outcome.result.ratePercent)} ao ano, ${formatCents(
                  outcome.result.capitalCents,
                )} tornam-se ${formatCents(outcome.result.finalTotalCents)} ao fim de ${outcome.result.years} anos.`
              : "Preenche os valores para ver o exemplo com os teus números."
          }
        />
      }
    />
  );
}
