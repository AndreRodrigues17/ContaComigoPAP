import { calculateCompoundInterest, calculateRealValue, type CompoundInterestYear } from "../financialMath";
import { parseEurosDetailed, parsePercentDetailed, parsePositiveIntegerDetailed } from "../money";
import {
  MAX_RESULT_CENTS,
  RESULT_TOO_BIG_MESSAGE,
  euroMessage,
  percentMessage,
  wholeNumberMessage,
} from "./fieldMessages";
import type { CalculationOutcome } from "./types";

export type InvestmentRawInputs = {
  initialAmount: string;
  monthlyContribution: string;
  annualReturnPercent: string;
  years: string;
  annualFeePercent: string;
  annualInflationPercent: string;
};

export const INVESTMENT_DEFAULT_INPUTS: InvestmentRawInputs = {
  initialAmount: "5000",
  monthlyContribution: "100",
  annualReturnPercent: "6",
  years: "20",
  annualFeePercent: "1",
  annualInflationPercent: "2",
};

export type InvestmentResult = {
  initialAmountCents: number;
  monthlyContributionCents: number;
  annualReturnPercent: number;
  years: number;
  annualFeePercent: number;
  annualInflationPercent: number;
  totalContributedCents: number;
  finalWithoutFeesCents: number;
  finalWithFeesCents: number;
  feesImpactCents: number;
  realFinalCents: number;
  gainCents: number;
  yearByYearWithFees: CompoundInterestYear[];
  yearByYearWithoutFees: CompoundInterestYear[];
};

const MAX_AMOUNT_CENTS = 100_000_000_00;
const MAX_YEARS = 80;
const MAX_RATE_PERCENT = 1000; // limite largo, só para apanhar erros de digitação.

/**
 * Valida e calcula o resultado do simulador de investimento: valor final
 * nominal e real, com e sem o efeito de uma comissão de gestão anual.
 * Reutiliza `calculateCompoundInterest` (Fase 5, agora também usada pelas
 * atividades "retirement-sim" e "fees-impact" da Fase 6) e
 * `calculateRealValue` (Fase 6) — a mesma abordagem dessas duas
 * atividades, aqui combinada num único simulador de uso livre.
 */
export function calculateInvestmentTool(
  inputs: InvestmentRawInputs,
): CalculationOutcome<InvestmentRawInputs, InvestmentResult> {
  const errors: Partial<Record<keyof InvestmentRawInputs, string>> = {};

  // Valor inicial 0 é aceite (começar do zero e só fazer reforços), mas não junto com reforço 0.
  const initial = parseEurosDetailed(inputs.initialAmount, { maxCents: MAX_AMOUNT_CENTS, allowZero: true });
  if (!initial.ok) errors.initialAmount = euroMessage(initial.problem, "o valor inicial", "5000");

  // Opcionais: vazio conta como 0.
  const monthly =
    inputs.monthlyContribution.trim() === ""
      ? ({ ok: true, value: 0 } as const)
      : parseEurosDetailed(inputs.monthlyContribution, { maxCents: MAX_AMOUNT_CENTS, allowZero: true });
  if (!monthly.ok) errors.monthlyContribution = euroMessage(monthly.problem, "o reforço mensal", "100");

  const returnRate = parsePercentDetailed(inputs.annualReturnPercent, MAX_RATE_PERCENT);
  if (!returnRate.ok) {
    errors.annualReturnPercent = percentMessage(returnRate.problem, "o retorno anual", "6", MAX_RATE_PERCENT);
  }

  const parsedYears = parsePositiveIntegerDetailed(inputs.years, MAX_YEARS);
  if (!parsedYears.ok) errors.years = wholeNumberMessage(parsedYears.problem, "anos", "20", MAX_YEARS, `${MAX_YEARS} anos`);

  const fee =
    inputs.annualFeePercent.trim() === ""
      ? ({ ok: true, value: 0 } as const)
      : parsePercentDetailed(inputs.annualFeePercent, MAX_RATE_PERCENT);
  if (!fee.ok) errors.annualFeePercent = percentMessage(fee.problem, "a comissão anual", "1", MAX_RATE_PERCENT);

  const inflation =
    inputs.annualInflationPercent.trim() === ""
      ? ({ ok: true, value: 0 } as const)
      : parsePercentDetailed(inputs.annualInflationPercent, MAX_RATE_PERCENT);
  if (!inflation.ok) {
    errors.annualInflationPercent = percentMessage(inflation.problem, "a inflação anual", "2", MAX_RATE_PERCENT);
  }

  if (!initial.ok || !monthly.ok || !returnRate.ok || !parsedYears.ok || !fee.ok || !inflation.ok) {
    return { ok: false, errors };
  }

  const initialAmountCents = initial.value;
  const monthlyContributionCents = monthly.value;
  const annualReturnPercent = returnRate.value;
  const years = parsedYears.value;
  const annualFeePercent = fee.value;
  const annualInflationPercent = inflation.value;

  if (initialAmountCents === 0 && monthlyContributionCents === 0) {
    return {
      ok: false,
      errors: { initialAmount: "Escreve um valor inicial ou um reforço mensal maior do que zero." },
    };
  }

  // Uma comissão igual ou superior ao retorno bruto é uma escolha válida a explorar
  // (mostra o efeito extremo das comissões); a taxa líquida nunca desce abaixo de 0.
  const netReturnPercent = Math.max(0, annualReturnPercent - annualFeePercent);

  const withFees = calculateCompoundInterest(initialAmountCents, netReturnPercent, years, monthlyContributionCents);
  const withoutFees = calculateCompoundInterest(initialAmountCents, annualReturnPercent, years, monthlyContributionCents);

  // O valor sem comissões é o maior dos dois: se passar o limite, não dá para mostrar.
  if (!Number.isFinite(withoutFees.finalTotalCents) || withoutFees.finalTotalCents > MAX_RESULT_CENTS) {
    return { ok: false, errors: { annualReturnPercent: RESULT_TOO_BIG_MESSAGE } };
  }

  const realFinalCents = calculateRealValue(withFees.finalTotalCents, annualInflationPercent, years);

  return {
    ok: true,
    result: {
      initialAmountCents,
      monthlyContributionCents,
      annualReturnPercent,
      years,
      annualFeePercent,
      annualInflationPercent,
      totalContributedCents: withFees.totalContributedCents,
      finalWithoutFeesCents: withoutFees.finalTotalCents,
      finalWithFeesCents: withFees.finalTotalCents,
      feesImpactCents: withoutFees.finalTotalCents - withFees.finalTotalCents,
      realFinalCents,
      gainCents: withFees.finalTotalCents - withFees.totalContributedCents,
      yearByYearWithFees: withFees.yearByYear,
      yearByYearWithoutFees: withoutFees.yearByYear,
    },
  };
}
