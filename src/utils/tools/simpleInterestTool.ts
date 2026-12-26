import { calculateSimpleInterest, type SimpleInterestYear } from "../financialMath";
import { parseEurosDetailed, parsePercentDetailed, parsePositiveIntegerDetailed } from "../money";
import { euroMessage, percentMessage, wholeNumberMessage } from "./fieldMessages";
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
const MAX_RATE_PERCENT = 1000; // limite largo, só para apanhar erros de digitação.

/**
 * Valida e calcula o resultado do simulador de juro simples.
 * Reutiliza `calculateSimpleInterest` da Fase 4, sem duplicar a fórmula.
 */
export function calculateSimpleInterestTool(
  inputs: SimpleInterestRawInputs,
): CalculationOutcome<SimpleInterestRawInputs, SimpleInterestResult> {
  const errors: Partial<Record<keyof SimpleInterestRawInputs, string>> = {};

  const capital = parseEurosDetailed(inputs.capital, { maxCents: MAX_CAPITAL_CENTS });
  if (!capital.ok) errors.capital = euroMessage(capital.problem, "o capital", "1000");

  const rate = parsePercentDetailed(inputs.ratePercent, MAX_RATE_PERCENT);
  if (!rate.ok) errors.ratePercent = percentMessage(rate.problem, "a taxa de juro", "5", MAX_RATE_PERCENT);

  const parsedYears = parsePositiveIntegerDetailed(inputs.years, MAX_YEARS);
  if (!parsedYears.ok) errors.years = wholeNumberMessage(parsedYears.problem, "anos", "3", MAX_YEARS, `${MAX_YEARS} anos`);

  // Qualquer erro impede o resultado (antes, um capital 0 mostrava resultado sem aviso).
  if (!capital.ok || !rate.ok || !parsedYears.ok) {
    return { ok: false, errors };
  }

  const capitalCents = capital.value;
  const ratePercent = rate.value;
  const years = parsedYears.value;

  const { yearByYear, totalInterestCents, finalTotalCents } = calculateSimpleInterest(capitalCents, ratePercent, years);

  return {
    ok: true,
    result: { capitalCents, ratePercent, years, totalInterestCents, finalTotalCents, yearByYear },
  };
}
