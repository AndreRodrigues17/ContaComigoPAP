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
  const handleReset = (): void => setInputs(INFLATION_DEFAULT_INPUTS);
  const handleModeChange = (mode: InflationMode): void => setInputs((current) => ({ ...current, mode }));

  return (
    <ToolLayout
      onReset={handleReset}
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
            </>
          ) : (
            <>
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
                { id: "perda-eur", label: "Perda de poder de compra", value: formatCents(outcome.result.purchasingPowerLossCents), tone: "warning" },
                { id: "perda-pct", label: "Perda em percentagem", value: formatPercent(outcome.result.purchasingPowerLossPercent) },
              ]}
            />
            <LineChart
              title="Evolução do poder de compra ao longo dos anos"
              xLabels={outcome.result.series.map((row) => `Ano ${row.year}`)}
              series={[
                {
                  id: "poder-compra",
                  label: "Valor real (poder de compra)",
                  colorVar: "--color-primary",
                  markerShape: "circle",
                  points: outcome.result.series.map((row) => ({
                    x: `Ano ${row.year}`,
                    y: row.realValueCents,
                    displayValue: formatCents(row.realValueCents),
                  })),
                },
              ]}
            />
            <DataTable
              caption="Poder de compra, ano a ano"
              columns={[
                { id: "ano", header: "Ano" },
                { id: "valor", header: "Valor real" },
              ]}
              rows={outcome.result.series.map((row) => ({ ano: row.year, valor: formatCents(row.realValueCents) }))}
            />
          </>
        ) : outcome.ok && outcome.result.mode === "variacao-precos" ? (
          <ResultSummary
            title="Resultado"
            items={[
              {
                id: "variacao",
                label: "Variação de preço",
                value: formatPercent(Math.abs(outcome.result.percentChange)) + (outcome.result.percentChange >= 0 ? " de subida" : " de descida"),
                emphasis: true,
                tone: outcome.result.percentChange > 0 ? "warning" : "positive",
              },
            ]}
          />
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche os valores à esquerda para veres o resultado.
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
                ? `${formatCents(outcome.result.amountCents)} daqui a ${outcome.result.years} anos, a ${formatPercent(
                    outcome.result.annualInflationPercent,
                  )} de inflação ao ano, valem hoje cerca de ${formatCents(outcome.result.realValueCents)}.`
                : `De ${formatCents(outcome.result.priceThenCents)} para ${formatCents(
                    outcome.result.priceNowCents,
                  )}: variação de ${formatPercent(Math.abs(outcome.result.percentChange))}.`
              : "Preenche os valores para ver o exemplo com os teus números."
          }
        />
      }
    />
  );
}
