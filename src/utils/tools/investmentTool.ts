import { calculateCompoundInterest, calculateRealValue, type CompoundInterestYear } from "../financialMath";
import { parseEurosToCents, parsePercent, parsePositiveInteger } from "../money";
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

  const initialAmountCents = parseEurosToCents(inputs.initialAmount, MAX_AMOUNT_CENTS);
  if (initialAmountCents === null || initialAmountCents < 0) {
    errors.initialAmount = "Escreve um valor maior ou igual a zero, por exemplo 5000 ou 5000,00.";
  }

  const monthlyContributionCents =
    inputs.monthlyContribution.trim() === "" ? 0 : parseEurosToCents(inputs.monthlyContribution, MAX_AMOUNT_CENTS);
  if (monthlyContributionCents === null) {
    errors.monthlyContribution = "Escreve um valor maior ou igual a zero, por exemplo 0 ou 100,00.";
  }

  const annualReturnPercent = parsePercent(inputs.annualReturnPercent);
  if (annualReturnPercent === null) {
    errors.annualReturnPercent = "Escreve uma taxa entre 0% e 1000%, por exemplo 6 ou 6,5.";
  }

  const years = parsePositiveInteger(inputs.years, MAX_YEARS);
  if (years === null) {
    errors.years = `Escreve um prazo entre 1 e ${MAX_YEARS} anos.`;
  }

  const annualFeePercent = inputs.annualFeePercent.trim() === "" ? 0 : parsePercent(inputs.annualFeePercent);
  if (annualFeePercent === null) {
    errors.annualFeePercent = "Escreve uma comissão entre 0% e 1000%, por exemplo 0 ou 1,5.";
  }

  const annualInflationPercent =
    inputs.annualInflationPercent.trim() === "" ? 0 : parsePercent(inputs.annualInflationPercent);
  if (annualInflationPercent === null) {
    errors.annualInflationPercent = "Escreve uma taxa entre 0% e 1000%, ou deixa em branco para 0.";
  }

  if (
    initialAmountCents === null ||
    monthlyContributionCents === null ||
    annualReturnPercent === null ||
    years === null ||
    annualFeePercent === null ||
    annualInflationPercent === null
  ) {
    return { ok: false, errors };
  }

  // Uma comissão igual ou superior ao retorno bruto é uma escolha válida a explorar
  // (mostra o efeito extremo das comissões); a taxa líquida nunca desce abaixo de 0.
  const netReturnPercent = Math.max(0, annualReturnPercent - annualFeePercent);

  const withFees = calculateCompoundInterest(initialAmountCents, netReturnPercent, years, monthlyContributionCents);
  const withoutFees = calculateCompoundInterest(initialAmountCents, annualReturnPercent, years, monthlyContributionCents);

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
