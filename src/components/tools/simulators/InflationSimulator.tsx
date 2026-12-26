import { useState } from "react";
import { NumberField } from "../NumberField";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { DataTable } from "../DataTable";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { summarizeRows, YEAR_SUMMARY } from "../../../utils/tools/tableSummary";
import { LineChart } from "../../LineChart";
import { formatCents, formatPercent } from "../../../utils/money";
import {
  INFLATION_DEFAULT_INPUTS,
  calculateInflationTool,
  type InflationMode,
  type InflationRawInputs,
} from "../../../utils/tools/inflationTool";

/**
 * Simulador de inflação, com dois modos: valor futuro (poder de compra de
 * um montante daqui a N anos) e variação de preços entre dois valores.
 * Reutiliza `calculateRealValue` (Fase 6) e `calculatePercentChange` (Fase 4).
 */
export function InflationSimulator() {
  const [inputs, setInputs] = useState<InflationRawInputs>(INFLATION_DEFAULT_INPUTS);
  const outcome = calculateInflationTool(inputs);
  // Ponto de partida ("Hoje", ano 0): o valor ainda sem efeito da inflação.
  const futureResult = outcome.ok && outcome.result.mode === "valor-futuro" ? outcome.result : null;
  const todayRow = futureResult !== null ? { year: 0, realValueCents: futureResult.amountCents } : null;
  const seriesFromToday = futureResult !== null && todayRow !== null ? [todayRow, ...futureResult.series] : [];
  // O resumo conta só os anos 1…N (até 10 anos mostra todos); "Hoje" fica sempre na primeira linha.
  const table = summarizeRows(futureResult !== null ? futureResult.series : [], (row) => row.year, YEAR_SUMMARY);
  const tableRows = todayRow !== null ? [todayRow, ...table.rows] : [];
  const yearLabel = (year: number): string => (year === 0 ? "Hoje" : `Ano ${year}`);
  const handleReset = (): void => setInputs(INFLATION_DEFAULT_INPUTS);

  // Variação de preços: subida, descida ou sem variação (antes dizia "0 % de subida").
  const priceChangeLabel = (percentChange: number): string =>
    percentChange === 0
      ? "0 % (o preço não mudou)"
      : `${formatPercent(Math.abs(percentChange))} de ${percentChange > 0 ? "subida" : "descida"}`;

  const stickyResult = !outcome.ok
    ? undefined
    : outcome.result.mode === "valor-futuro"
      ? { label: "Valor real", value: formatCents(outcome.result.realValueCents) }
      : { label: "Variação de preço", value: priceChangeLabel(outcome.result.percentChange) };
  const handleModeChange = (mode: InflationMode): void => setInputs((current) => ({ ...current, mode }));

  return (
    <ToolLayout
      onReset={handleReset}
      stickyResult={stickyResult}
      formSection={
        <>
          <fieldset className="tool-mode-switch">
            <legend>O que queres calcular?</legend>
            <div className="tool-mode-switch__options">
              <label className="tool-mode-switch__option">
                <input
                  type="radio"
                  name="modo-inflacao"
                  checked={inputs.mode === "valor-futuro"}
                  onChange={() => handleModeChange("valor-futuro")}
                />
                Poder de compra de um valor no futuro
              </label>
              <label className="tool-mode-switch__option">
                <input
                  type="radio"
                  name="modo-inflacao"
                  checked={inputs.mode === "variacao-precos"}
                  onChange={() => handleModeChange("variacao-precos")}
                />
                Variação entre um preço antigo e um preço novo
              </label>
            </div>
          </fieldset>

          {inputs.mode === "valor-futuro" ? (
            <>
              <EuroInput
                id="inflacao-valor"
                label="Valor"
                value={inputs.amount}
                onChange={(value) => setInputs((current) => ({ ...current, amount: value }))}
                errorMessage={!outcome.ok ? outcome.errors.amount : undefined}
                placeholder="1000,00"
              />
              <div className="tool-field-pair">
              <NumberField
                id="inflacao-taxa"
                label="Inflação anual"
                unit="%"
                value={inputs.annualInflationPercent}
                onChange={(value) => setInputs((current) => ({ ...current, annualInflationPercent: value }))}
                errorMessage={!outcome.ok ? outcome.errors.annualInflationPercent : undefined}
                placeholder="3"
              />
              <NumberField
                id="inflacao-anos"
                label="Prazo"
                unit="anos"
                value={inputs.years}
                onChange={(value) => setInputs((current) => ({ ...current, years: value }))}
                errorMessage={!outcome.ok ? outcome.errors.years : undefined}
                placeholder="10"
                helpText="Entre 1 e 100 anos."
              />
              </div>
            </>
          ) : (
            <>
              <div className="tool-field-pair">
              <EuroInput
                id="inflacao-preco-antigo"
                label="Preço antigo"
                value={inputs.priceThen}
                onChange={(value) => setInputs((current) => ({ ...current, priceThen: value }))}
                errorMessage={!outcome.ok ? outcome.errors.priceThen : undefined}
                placeholder="80,00"
              />
              <EuroInput
                id="inflacao-preco-novo"
                label="Preço novo"
                value={inputs.priceNow}
                onChange={(value) => setInputs((current) => ({ ...current, priceNow: value }))}
                errorMessage={!outcome.ok ? outcome.errors.priceNow : undefined}
                placeholder="95,00"
              />
              </div>
            </>
          )}
        </>
      }
      resultsSection={
        outcome.ok && outcome.result.mode === "valor-futuro" ? (
          <>
            <ResultSummary
              title="Resultado"
              items={[
                { id: "real", label: "Valor real (poder de compra)", value: formatCents(outcome.result.realValueCents), emphasis: true },
                {
                  id: "perda-eur",
                  label: "Perda de poder de compra",
                  value: formatCents(outcome.result.purchasingPowerLossCents),
                  // Sem perda (inflação 0 %), sem símbolo de aviso.
                  tone: outcome.result.purchasingPowerLossCents > 0 ? "warning" : "neutral",
                },
                { id: "perda-pct", label: "Perda em percentagem", value: formatPercent(outcome.result.purchasingPowerLossPercent) },
              ]}
            />
            <LineChart
              title="Evolução do poder de compra ao longo dos anos"
              xLabels={seriesFromToday.map((row) => yearLabel(row.year))}
              series={[
                {
                  id: "poder-compra",
                  label: "Valor real (poder de compra)",
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: seriesFromToday.map((row) => ({
                    x: yearLabel(row.year),
                    y: row.realValueCents,
                    displayValue: formatCents(row.realValueCents),
                  })),
                },
              ]}
            />
            <DataTable
              caption={table.isSummary ? "Poder de compra (resumo)" : "Poder de compra, ano a ano"}
              columns={[
                { id: "ano", header: "Ano" },
                { id: "valor", header: "Valor real" },
              ]}
              rows={tableRows.map((row) => ({ ano: row.year === 0 ? "Hoje" : row.year, valor: formatCents(row.realValueCents) }))}
            />
          </>
        ) : outcome.ok && outcome.result.mode === "variacao-precos" ? (
          <ResultSummary
            title="Resultado"
            items={[
              {
                id: "variacao",
                label: "Variação de preço",
                value: priceChangeLabel(outcome.result.percentChange),
                emphasis: true,
                tone: outcome.result.percentChange > 0 ? "warning" : outcome.result.percentChange < 0 ? "positive" : "neutral",
              },
            ]}
          />
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche os valores para veres o resultado.
          </p>
        )
      }
      formulaSection={
        <FormulaBox
          formula={
            inputs.mode === "valor-futuro"
              ? "Valor real = Valor nominal ÷ (1 + inflação) ^ anos"
              : "Variação (%) = (Preço novo − Preço antigo) ÷ Preço antigo × 100"
          }
          example={
            outcome.ok
              ? outcome.result.mode === "valor-futuro"
                ? `${formatCents(outcome.result.amountCents)} daqui a ${outcome.result.years} ${outcome.result.years === 1 ? "ano" : "anos"}, a ${formatPercent(
                    outcome.result.annualInflationPercent,
                  )} de inflação ao ano, valem hoje cerca de ${formatCents(outcome.result.realValueCents)}.`
                : `De ${formatCents(outcome.result.priceThenCents)} para ${formatCents(
                    outcome.result.priceNowCents,
                  )}: ${priceChangeLabel(outcome.result.percentChange)}.`
              : "Preenche os valores para veres o exemplo com os teus números."
          }
        />
      }
    />
  );
}
