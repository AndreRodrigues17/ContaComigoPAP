import { calculateCompoundInterest, type CompoundInterestYear } from "../financialMath";
import { parseEurosToCents, parsePercent, parsePositiveInteger } from "../money";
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

/**
 * Valida e calcula o resultado do simulador de juro composto.
 * Reutiliza `calculateCompoundInterest` (com frequência de capitalização
 * anual ou mensal e entrada mensal opcional).
 */
export function calculateCompoundInterestTool(
  inputs: CompoundInterestRawInputs,
): CalculationOutcome<CompoundInterestRawInputs, CompoundInterestResult> {
  const errors: Partial<Record<keyof CompoundInterestRawInputs, string>> = {};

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

  const monthlyContributionCents =
    inputs.monthlyContribution.trim() === "" ? 0 : parseEurosToCents(inputs.monthlyContribution, MAX_CAPITAL_CENTS);
  if (monthlyContributionCents === null) {
    errors.monthlyContribution = "Escreve um valor maior ou igual a zero, por exemplo 0 ou 100,00.";
  }

  if (capitalCents === null || ratePercent === null || years === null || monthlyContributionCents === null) {
    return { ok: false, errors };
  }

  const compound = calculateCompoundInterest(capitalCents, ratePercent, years, monthlyContributionCents, inputs.frequency);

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
