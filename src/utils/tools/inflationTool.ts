import { calculatePercentChange, calculateRealValue } from "../financialMath";
import { parseEurosDetailed, parsePercentDetailed, parsePositiveIntegerDetailed } from "../money";
import { euroMessage, percentMessage, wholeNumberMessage } from "./fieldMessages";
import type { CalculationOutcome } from "./types";

export type InflationMode = "valor-futuro" | "variacao-precos";

export type InflationRawInputs = {
  mode: InflationMode;
  // Modo "valor-futuro":
  amount: string;
  annualInflationPercent: string;
  years: string;
  // Modo "variação de preços":
  priceThen: string;
  priceNow: string;
};

export const INFLATION_DEFAULT_INPUTS: InflationRawInputs = {
  mode: "valor-futuro",
  amount: "1000",
  annualInflationPercent: "3",
  years: "10",
  priceThen: "80",
  priceNow: "95",
};

export type InflationFutureValueResult = {
  mode: "valor-futuro";
  amountCents: number;
  annualInflationPercent: number;
  years: number;
  realValueCents: number;
  purchasingPowerLossCents: number;
  purchasingPowerLossPercent: number;
  series: { year: number; realValueCents: number }[];
};

export type InflationPriceChangeResult = {
  mode: "variacao-precos";
  priceThenCents: number;
  priceNowCents: number;
  percentChange: number;
};

export type InflationResult = InflationFutureValueResult | InflationPriceChangeResult;

const MAX_AMOUNT_CENTS = 100_000_000_00;
const MAX_YEARS = 100;
const MAX_RATE_PERCENT = 1000; // limite largo, só para apanhar erros de digitação.

/**
 * Valida e calcula o resultado do simulador de inflação, nos dois modos:
 * valor futuro (poder de compra de um montante daqui a N anos) e variação
 * de preços (percentagem entre um preço antigo e um preço novo). Reutiliza
 * `calculateRealValue` (Fase 6) e `calculatePercentChange` (Fase 4).
 */
export function calculateInflationTool(
  inputs: InflationRawInputs,
): CalculationOutcome<InflationRawInputs, InflationResult> {
  const errors: Partial<Record<keyof InflationRawInputs, string>> = {};

  if (inputs.mode === "valor-futuro") {
    const amount = parseEurosDetailed(inputs.amount, { maxCents: MAX_AMOUNT_CENTS });
    if (!amount.ok) errors.amount = euroMessage(amount.problem, "o valor", "1000");

    const rate = parsePercentDetailed(inputs.annualInflationPercent, MAX_RATE_PERCENT);
    if (!rate.ok) errors.annualInflationPercent = percentMessage(rate.problem, "a inflação anual", "3", MAX_RATE_PERCENT);

    const parsedYears = parsePositiveIntegerDetailed(inputs.years, MAX_YEARS);
    if (!parsedYears.ok) errors.years = wholeNumberMessage(parsedYears.problem, "anos", "10", MAX_YEARS, `${MAX_YEARS} anos`);

    // Qualquer erro impede o resultado (antes, um valor 0 mostrava resultado sem aviso).
    if (!amount.ok || !rate.ok || !parsedYears.ok) {
      return { ok: false, errors };
    }

    const amountCents = amount.value;
    const annualInflationPercent = rate.value;
    const years = parsedYears.value;

    const series = Array.from({ length: years }, (_, index) => {
      const year = index + 1;
      return { year, realValueCents: calculateRealValue(amountCents, annualInflationPercent, year) };
    });
    const realValueCents = series[series.length - 1].realValueCents;
    const purchasingPowerLossCents = amountCents - realValueCents;
    const purchasingPowerLossPercent = amountCents > 0 ? (purchasingPowerLossCents / amountCents) * 100 : 0;

    return {
      ok: true,
      result: {
        mode: "valor-futuro",
        amountCents,
        annualInflationPercent,
        years,
        realValueCents,
        purchasingPowerLossCents,
        purchasingPowerLossPercent,
        series,
      },
    };
  }

  const priceThen = parseEurosDetailed(inputs.priceThen, { maxCents: MAX_AMOUNT_CENTS });
  if (!priceThen.ok) {
    errors.priceThen =
      priceThen.problem === "zero" ? "O preço antigo não pode ser zero." : euroMessage(priceThen.problem, "o preço antigo", "80");
  }

  // O preço novo pode ser 0 (ex.: algo que passou a ser grátis).
  const priceNow = parseEurosDetailed(inputs.priceNow, { maxCents: MAX_AMOUNT_CENTS, allowZero: true });
  if (!priceNow.ok) errors.priceNow = euroMessage(priceNow.problem, "o preço novo", "95");

  if (!priceThen.ok || !priceNow.ok) {
    return { ok: false, errors };
  }

  const priceThenCents = priceThen.value;
  const priceNowCents = priceNow.value;

  const percentChange = calculatePercentChange(priceThenCents, priceNowCents);
  if (percentChange === null) {
    return { ok: false, errors: { priceThen: "O preço antigo não pode ser zero." } };
  }

  return {
    ok: true,
    result: { mode: "variacao-precos", priceThenCents, priceNowCents, percentChange },
  };
}
