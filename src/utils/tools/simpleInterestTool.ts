import { calculateSimpleInterest, type SimpleInterestYear } from "../financialMath";
import { parseEurosToCents, parsePercent, parsePositiveInteger } from "../money";
import type { CalculationOutcome } from "./types";

export type SimpleInterestRawInputs = {
  capital: string;
  ratePercent: string;
  years: string;
};

export const SIMPLE_INTEREST_DEFAULT_INPUTS: SimpleInterestRawInputs = {
  capital: "1000",
  ratePercent: "5",
  years: "3",
};

export type SimpleInterestResult = {
  capitalCents: number;
  ratePercent: number;
  years: number;
  totalInterestCents: number;
  finalTotalCents: number;
  yearByYear: SimpleInterestYear[];
};

const MAX_CAPITAL_CENTS = 100_000_000_00;
const MAX_YEARS = 100;

/**
 * Valida e calcula o resultado do simulador de juro simples.
 * Reutiliza `calculateSimpleInterest` da Fase 4, sem duplicar a fórmula.
 */
export function calculateSimpleInterestTool(
  inputs: SimpleInterestRawInputs,
): CalculationOutcome<SimpleInterestRawInputs, SimpleInterestResult> {
  const errors: Partial<Record<keyof SimpleInterestRawInputs, string>> = {};

  const capitalCents = parseEurosToCents(inputs.capital, MAX_CAPITAL_CENTS);
  if (capitalCents === null || capitalCents <= 0) {
    errors.capital = "Escreve um capital maior do que zero, por exemplo 1000 ou 1000,00.";
  }

  const ratePercent = parsePercent(inputs.ratePercent);
  if (ratePercent === null) {
    errors.ratePercent = "Escreve uma taxa entre 0% e 1000%, por exemplo 5 ou 5,5.";
  }

  const years = parsePositiveInteger(inputs.years, MAX_YEARS);
  if (years === null) {
    errors.years = `Escreve um prazo entre 1 e ${MAX_YEARS} anos.`;
  }

  if (capitalCents === null || ratePercent === null || years === null) {
    return { ok: false, errors };
  }

  const { yearByYear, totalInterestCents, finalTotalCents } = calculateSimpleInterest(capitalCents, ratePercent, years);

  return {
    ok: true,
    result: { capitalCents, ratePercent, years, totalInterestCents, finalTotalCents, yearByYear },
  };
}
