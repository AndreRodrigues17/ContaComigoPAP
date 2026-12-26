import { calculateCompoundInterest, type CompoundInterestYear } from "../financialMath";
import { parseEurosDetailed, parsePercentDetailed, parsePositiveIntegerDetailed } from "../money";
import { euroMessage, percentMessage, wholeNumberMessage, MAX_RESULT_CENTS, RESULT_TOO_BIG_MESSAGE } from "./fieldMessages";
import type { CalculationOutcome } from "./types";

export type CompoundingFrequency = "annual" | "monthly";

export type CompoundInterestRawInputs = {
  capital: string;
  ratePercent: string;
  years: string;
  monthlyContribution: string;
  frequency: CompoundingFrequency;
};

export const COMPOUND_INTEREST_DEFAULT_INPUTS: CompoundInterestRawInputs = {
  capital: "1000",
  ratePercent: "5",
  years: "10",
  monthlyContribution: "0",
  frequency: "annual",
};

export type CompoundInterestResult = {
  capitalCents: number;
  ratePercent: number;
  years: number;
  monthlyContributionCents: number;
  frequency: CompoundingFrequency;
  finalTotalCents: number;
  totalContributedCents: number;
  totalInterestCents: number;
  yearByYear: CompoundInterestYear[];
  /** Resumo acumulado no formato "Dinheiro colocado / Juros ganhos / Total". */
  summary: CompoundSummaryRow[];
};

/**
 * Uma linha do resumo acumulado do juro composto (formato pedido:
 * Ano | Dinheiro colocado | Juros ganhos | Total). "Dinheiro colocado" é
 * o total aportado até ao fim do ano (capital + entradas mensais
 * acumuladas), os "Juros ganhos" são o juro ACUMULADO até esse ano e o
 * "Total" é colocado + ganhos.
 */
export type CompoundSummaryRow = {
  year: number;
  placedCents: number;
  interestCents: number;
  totalCents: number;
};

/**
 * Constrói o resumo acumulado a partir da série ano a ano do composto
 * (função pura: recebe dados, devolve dados).
 */
export function buildCompoundSummary(
  capitalCents: number,
  monthlyContributionCents: number,
  yearByYear: CompoundInterestYear[],
): CompoundSummaryRow[] {
  let interestSoFarCents = 0;
  return yearByYear.map((row) => {
    interestSoFarCents += row.interestCents;
    return {
      year: row.year,
      placedCents: capitalCents + monthlyContributionCents * 12 * row.year,
      interestCents: interestSoFarCents,
      totalCents: row.totalCents,
    };
  });
}

const MAX_CAPITAL_CENTS = 100_000_000_00;
const MAX_YEARS = 100;
const MAX_RATE_PERCENT = 1000; // limite largo, só para apanhar erros de digitação.

/**
 * Valida e calcula o resultado do simulador de juro composto.
 * Reutiliza `calculateCompoundInterest` (com frequência de capitalização
 * anual ou mensal e entrada mensal opcional).
 */
export function calculateCompoundInterestTool(
  inputs: CompoundInterestRawInputs,
): CalculationOutcome<CompoundInterestRawInputs, CompoundInterestResult> {
  const errors: Partial<Record<keyof CompoundInterestRawInputs, string>> = {};

  // Capital 0 é aceite (começar do zero e só fazer reforços), mas não junto com reforço 0.
  const capital = parseEurosDetailed(inputs.capital, { maxCents: MAX_CAPITAL_CENTS, allowZero: true });
  if (!capital.ok) errors.capital = euroMessage(capital.problem, "o capital inicial", "1000");

  const rate = parsePercentDetailed(inputs.ratePercent, MAX_RATE_PERCENT);
  if (!rate.ok) errors.ratePercent = percentMessage(rate.problem, "a taxa de juro", "5", MAX_RATE_PERCENT);

  const parsedYears = parsePositiveIntegerDetailed(inputs.years, MAX_YEARS);
  if (!parsedYears.ok) errors.years = wholeNumberMessage(parsedYears.problem, "anos", "10", MAX_YEARS, `${MAX_YEARS} anos`);

  // Opcional: vazio conta como 0.
  const monthly =
    inputs.monthlyContribution.trim() === ""
      ? ({ ok: true, value: 0 } as const)
      : parseEurosDetailed(inputs.monthlyContribution, { maxCents: MAX_CAPITAL_CENTS, allowZero: true });
  if (!monthly.ok) errors.monthlyContribution = euroMessage(monthly.problem, "o reforço mensal", "100");

  if (!capital.ok || !rate.ok || !parsedYears.ok || !monthly.ok) {
    return { ok: false, errors };
  }

  const capitalCents = capital.value;
  const ratePercent = rate.value;
  const years = parsedYears.value;
  const monthlyContributionCents = monthly.value;

  if (capitalCents === 0 && monthlyContributionCents === 0) {
    return {
      ok: false,
      errors: { capital: "Escreve um capital inicial ou um reforço mensal maior do que zero." },
    };
  }

  const compound = calculateCompoundInterest(capitalCents, ratePercent, years, monthlyContributionCents, inputs.frequency);

  if (!Number.isFinite(compound.finalTotalCents) || compound.finalTotalCents > MAX_RESULT_CENTS) {
    return { ok: false, errors: { ratePercent: RESULT_TOO_BIG_MESSAGE } };
  }

  return {
    ok: true,
    result: {
      capitalCents,
      ratePercent,
      years,
      monthlyContributionCents,
      frequency: inputs.frequency,
      finalTotalCents: compound.finalTotalCents,
      totalContributedCents: compound.totalContributedCents,
      totalInterestCents: compound.totalInterestCents,
      yearByYear: compound.yearByYear,
      summary: buildCompoundSummary(capitalCents, monthlyContributionCents, compound.yearByYear),
    },
  };
}
