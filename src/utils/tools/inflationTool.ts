import { calculatePercentChange, calculateRealValue } from "../financialMath";
import { parseEurosToCents, parsePercent, parsePositiveInteger } from "../money";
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
    const amountCents = parseEurosToCents(inputs.amount, MAX_AMOUNT_CENTS);
    if (amountCents === null || amountCents <= 0) {
      errors.amount = "Escreve um valor maior do que zero, por exemplo 1000 ou 1000,00.";
    }

    const annualInflationPercent = parsePercent(inputs.annualInflationPercent);
    if (annualInflationPercent === null) {
      errors.annualInflationPercent = "Escreve uma taxa entre 0% e 1000%, por exemplo 3 ou 3,5.";
    }

    const years = parsePositiveInteger(inputs.years, MAX_YEARS);
    if (years === null) {
      errors.years = `Escreve um prazo entre 1 e ${MAX_YEARS} anos.`;
    }

    if (amountCents === null || annualInflationPercent === null || years === null) {
      return { ok: false, errors };
    }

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

  const priceThenCents = parseEurosToCents(inputs.priceThen, MAX_AMOUNT_CENTS);
  if (priceThenCents === null || priceThenCents <= 0) {
    errors.priceThen = "Escreve um preço maior do que zero, por exemplo 80 ou 80,00.";
  }

  const priceNowCents = parseEurosToCents(inputs.priceNow, MAX_AMOUNT_CENTS);
  if (priceNowCents === null || priceNowCents < 0) {
    errors.priceNow = "Escreve um preço maior ou igual a zero, por exemplo 95 ou 95,00.";
  }

  if (priceThenCents === null || priceNowCents === null) {
    return { ok: false, errors };
  }

  const percentChange = calculatePercentChange(priceThenCents, priceNowCents);
  if (percentChange === null) {
    return { ok: false, errors: { priceThen: "O preço antigo não pode ser zero." } };
  }

  return {
    ok: true,
    result: { mode: "variacao-precos", priceThenCents, priceNowCents, percentChange },
  };
}
