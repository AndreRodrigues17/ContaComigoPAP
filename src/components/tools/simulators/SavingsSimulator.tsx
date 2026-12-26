import { useState } from "react";
import { TablePeriodSwitch, type TablePeriod } from "../TablePeriodSwitch";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { summarizeRows, MONTH_SUMMARY, YEAR_SUMMARY } from "../../../utils/tools/tableSummary";
import { LineChart } from "../../LineChart";
import { formatCents } from "../../../utils/money";
import {
  SAVINGS_DEFAULT_INPUTS,
  calculateSavingsTool,
  type SavingsMode,
  type SavingsRawInputs,
} from "../../../utils/tools/savingsTool";

/**
 * Calculadora de poupança: escolhe-se um dos dois modos (poupar um valor
 * fixo por mês e ver quanto tempo demora, ou definir um prazo e ver quanto
 * poupar por mês) para atingir um objetivo. Reutiliza a mesma lógica da
 * atividade "savings-goal" dos percursos (`calculateMonthlyContribution`),
 * agora também com o modo inverso.
 */
export function SavingsSimulator() {
  const [inputs, setInputs] = useState<SavingsRawInputs>(SAVINGS_DEFAULT_INPUTS);

  const outcome = calculateSavingsTool(inputs);

  const handleReset = (): void => setInputs(SAVINGS_DEFAULT_INPUTS);
  const handleModeChange = (mode: SavingsMode): void => setInputs((current) => ({ ...current, mode }));

  const mainResult = outcome.ok
    ? {
        label: inputs.mode === "por-mes" ? "Tempo até ao objetivo" : "Poupar por mês",
        value:
          inputs.mode === "por-mes"
            ? `${outcome.result.months} ${outcome.result.months === 1 ? "mês" : "meses"}`
            : formatCents(outcome.result.monthlyContributionCents),
      }
    : undefined;

  const [tablePeriod, setTablePeriod] = useState<TablePeriod>("meses");
  const monthTable = summarizeRows(outcome.ok ? outcome.result.series : [], (row) => row.month, MONTH_SUMMARY);
  // Por anos: o total guardado no último mês de cada ano (o último ano pode
  // ter menos de 12 meses, ex.: 18 meses = ano 1 e ano 2).
  const yearlySeries = outcome.ok
    ? outcome.result.series
        .filter((row, index, all) => row.month % 12 === 0 || index === all.length - 1)
        .map((row) => ({ year: Math.ceil(row.month / 12), savedCents: row.savedCents }))
    : [];
  const yearTable = summarizeRows(yearlySeries, (row) => row.year, YEAR_SUMMARY);
  const table = tablePeriod === "anos" ? yearTable : monthTable;
  const summaryRows =
    tablePeriod === "anos"
      ? yearTable.rows.map((row) => ({ periodo: row.year, guardado: formatCents(row.savedCents) }))
      : monthTable.rows.map((row) => ({ periodo: row.month, guardado: formatCents(row.savedCents) }));

  return (
    <ToolLayout
      onReset={handleReset}
      stickyResult={mainResult}
      formSection={
        <>
          <fieldset className="tool-mode-switch">
            <legend>Como queres calcular?</legend>
            <div className="tool-mode-switch__options">
              <label className="tool-mode-switch__option">
                <input
                  type="radio"
                  name="modo-poupanca"
                  checked={inputs.mode === "por-prazo"}
                  onChange={() => handleModeChange("por-prazo")}
                />
                Sei o prazo, quero saber quanto poupar por mês
              </label>
              <label className="tool-mode-switch__option">
                <input
                  type="radio"
                  name="modo-poupanca"
                  checked={inputs.mode === "por-mes"}
                  onChange={() => handleModeChange("por-mes")}
                />
                Sei quanto poupo por mês, quero saber quanto tempo demora
              </label>
            </div>
          </fieldset>

          <div className="tool-field-pair">
          <EuroInput
            id="poupanca-objetivo"
            label="Objetivo"
            value={inputs.goal}
            onChange={(value) => setInputs((current) => ({ ...current, goal: value }))}
            errorMessage={!outcome.ok ? outcome.errors.goal : undefined}
            placeholder="3000,00"
          />
          <EuroInput
            id="poupanca-ja-guardado"
            label="Valor já poupado"
            value={inputs.alreadySaved}
            onChange={(value) => setInputs((current) => ({ ...current, alreadySaved: value }))}
            errorMessage={!outcome.ok ? outcome.errors.alreadySaved : undefined}
            placeholder="0,00"
          />
          </div>

          {inputs.mode === "por-mes" ? (
            <EuroInput
              id="poupanca-entrada-mensal"
              label="Reforço mensal"
              value={inputs.monthlyContribution}
              onChange={(value) => setInputs((current) => ({ ...current, monthlyContribution: value }))}
              errorMessage={!outcome.ok ? outcome.errors.monthlyContribution : undefined}
              placeholder="150,00"
            />
          ) : (
            <NumberField
              id="poupanca-prazo"
              label="Prazo"
              unit="meses"
              value={inputs.months}
              onChange={(value) => setInputs((current) => ({ ...current, months: value }))}
              errorMessage={!outcome.ok ? outcome.errors.months : undefined}
              placeholder="18"
              helpText="Entre 1 e 1200 meses (100 anos)."
            />
          )}
        </>
      }
      resultsSection={
        outcome.ok ? (
          <>
            <ResultSummary
              title="Resultado"
              items={[
                { id: "principal", label: mainResult?.label ?? "", value: mainResult?.value ?? "", emphasis: true },
                { id: "data", label: "Data aproximada de conclusão", value: outcome.result.estimatedDateLabel },
                { id: "falta", label: "Falta poupar", value: formatCents(outcome.result.remainingCents) },
              ]}
            />
            <LineChart
              title="Evolução do valor poupado até ao objetivo"
              xLabels={outcome.result.series.map((row) => `Mês ${row.month}`)}
              series={[
                {
                  id: "poupanca",
                  label: "Valor acumulado",
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: outcome.result.series.map((row) => ({
                    x: `Mês ${row.month}`,
                    y: row.savedCents,
                    displayValue: formatCents(row.savedCents),
                  })),
                },
              ]}
            />
            <DataTable
              caption={
                table.isSummary
                  ? "Evolução da poupança (resumo)"
                  : tablePeriod === "anos"
                    ? "Evolução da poupança, ano a ano"
                    : "Evolução da poupança, mês a mês"
              }
              toolbar={<TablePeriodSwitch name="poupanca-tabela" value={tablePeriod} onChange={setTablePeriod} />}
              columns={[
                { id: "periodo", header: tablePeriod === "anos" ? "Ano" : "Mês" },
                { id: "guardado", header: "Total guardado" },
              ]}
              rows={summaryRows}
            />
          </>
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche os valores para veres o resultado.
          </p>
        )
      }
      formulaSection={
        inputs.mode === "por-mes" ? (
          <FormulaBox
            formula="Meses necessários = (Objetivo − Já poupado) ÷ Reforço mensal"
            example={
              outcome.ok
                ? `Neste exemplo: (${formatCents(outcome.result.goalCents)} − ${formatCents(
                    outcome.result.alreadySavedCents,
                  )}) ÷ ${formatCents(outcome.result.monthlyContributionCents)} ≈ ${outcome.result.months} meses.`
                : "Preenche os valores para veres o exemplo com os teus números."
            }
          />
        ) : (
          <FormulaBox
            formula="Poupar por mês = (Objetivo − Já poupado) ÷ Prazo"
            example={
              outcome.ok
                ? `Neste exemplo: (${formatCents(outcome.result.goalCents)} − ${formatCents(
                    outcome.result.alreadySavedCents,
                  )}) ÷ ${outcome.result.months} ${outcome.result.months === 1 ? "mês" : "meses"} ≈ ${formatCents(
                    outcome.result.monthlyContributionCents,
                  )}.`
                : "Preenche os valores para veres o exemplo com os teus números."
            }
          />
        )
      }
    />
  );
}
