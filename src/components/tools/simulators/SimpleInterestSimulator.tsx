import { useState } from "react";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { summarizeRows, YEAR_SUMMARY } from "../../../utils/tools/tableSummary";
import { formatCents, formatPercent } from "../../../utils/money";
import {
  SIMPLE_INTEREST_DEFAULT_INPUTS,
  calculateSimpleInterestTool,
  type SimpleInterestRawInputs,
} from "../../../utils/tools/simpleInterestTool";

/**
 * Simulador de juro simples: capital, taxa anual e prazo em anos.
 * Reutiliza `calculateSimpleInterest` (Fase 4), a mesma função usada pela
 * atividade "simple-interest" dos percursos.
 */
export function SimpleInterestSimulator() {
  const [inputs, setInputs] = useState<SimpleInterestRawInputs>(SIMPLE_INTEREST_DEFAULT_INPUTS);
  const outcome = calculateSimpleInterestTool(inputs);
  const handleReset = (): void => setInputs(SIMPLE_INTEREST_DEFAULT_INPUTS);

  const table = summarizeRows(outcome.ok ? outcome.result.yearByYear : [], (row) => row.year, YEAR_SUMMARY);

  return (
    <ToolLayout
      onReset={handleReset}
      stickyResult={
        outcome.ok ? { label: "Juros totais", value: formatCents(outcome.result.totalInterestCents) } : undefined
      }
      formSection={
        <>
          <EuroInput
            id="juros-simples-capital"
            label="Capital"
            value={inputs.capital}
            onChange={(value) => setInputs((current) => ({ ...current, capital: value }))}
            errorMessage={!outcome.ok ? outcome.errors.capital : undefined}
            placeholder="1000,00"
          />
          <div className="tool-field-pair">
          <NumberField
            id="juros-simples-taxa"
            label="Taxa de juro anual"
            unit="%"
            value={inputs.ratePercent}
            onChange={(value) => setInputs((current) => ({ ...current, ratePercent: value }))}
            errorMessage={!outcome.ok ? outcome.errors.ratePercent : undefined}
            placeholder="5"
          />
          <NumberField
            id="juros-simples-prazo"
            label="Prazo"
            unit="anos"
            value={inputs.years}
            onChange={(value) => setInputs((current) => ({ ...current, years: value }))}
            errorMessage={!outcome.ok ? outcome.errors.years : undefined}
            placeholder="3"
            helpText="Entre 1 e 100 anos."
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
                { id: "juros", label: "Juros totais", value: formatCents(outcome.result.totalInterestCents), emphasis: true },
                { id: "final", label: "Valor final", value: formatCents(outcome.result.finalTotalCents) },
              ]}
            />
            <DataTable
              caption={table.isSummary ? "Evolução com juro simples (resumo)" : "Evolução ano a ano com juro simples"}
              columns={[
                { id: "ano", header: "Ano" },
                { id: "juro", header: "Juro acumulado" },
                { id: "total", header: "Total" },
              ]}
              rows={table.rows.map((row) => ({
                ano: row.year,
                juro: formatCents(row.interestCents),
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
          formula="Juro simples (J) = Capital (C) × Taxa (i) × Anos (t)"
          example={
            outcome.ok
              ? `Neste exemplo: ${formatCents(outcome.result.capitalCents)} × ${formatPercent(
                  outcome.result.ratePercent,
                )} × ${outcome.result.years} = ${formatCents(outcome.result.totalInterestCents)} de juros.`
              : "Preenche os valores para veres o exemplo com os teus números."
          }
        />
      }
    />
  );
}
