import { calculateMonthlyContribution, calculateMonthsToReachGoal, buildSavingsPlanSeries } from "../financialMath";
import { parseEurosToCents, parsePositiveInteger } from "../money";
import type { CalculationOutcome } from "./types";

/** Modo de cálculo escolhido pelo utilizador na calculadora de poupança. */
export type SavingsMode = "por-mes" | "por-prazo";

/** Valores por omissão (texto, tal como aparecem no formulário) da calculadora de poupança. */
export const SAVINGS_DEFAULT_INPUTS: SavingsRawInputs = {
  mode: "por-prazo",
  goal: "3000",
  alreadySaved: "300",
  monthlyContribution: "150",
  months: "18",
};

export type SavingsRawInputs = {
  mode: SavingsMode;
  goal: string;
  alreadySaved: string;
  /** Só usado quando `mode === "por-mes"`. */
  monthlyContribution: string;
  /** Só usado quando `mode === "por-prazo"`. */
  months: string;
};

export type SavingsResult = {
  goalCents: number;
  alreadySavedCents: number;
  remainingCents: number;
  monthlyContributionCents: number;
  months: number;
  estimatedDateLabel: string;
  series: { month: number; savedCents: number }[];
};

const MAX_GOAL_CENTS = 100_000_000_00; // 100 milhões de euros: limite generoso para apanhar erros de digitação.
const MAX_MONTHS = 600; // 50 anos.

function formatEstimatedDate(monthsFromNow: number): string {
  const date = new Date();
  date.setMonth(date.getMonth() + monthsFromNow);
  return date.toLocaleDateString("pt-PT", { month: "long", year: "numeric" });
}

/**
 * Valida e calcula o resultado da calculadora de poupança, nos dois modos
 * possíveis: dada uma entrada mensal, quantos meses até ao objetivo; ou
 * dado um prazo, quanto poupar por mês. Reutiliza a lógica de
 * `savings-goal` (`calculateMonthlyContribution`) e as novas funções
 * `calculateMonthsToReachGoal`/`buildSavingsPlanSeries`.
 */
export function calculateSavingsTool(inputs: SavingsRawInputs): CalculationOutcome<SavingsRawInputs, SavingsResult> {
  const errors: Partial<Record<keyof SavingsRawInputs, string>> = {};

  const goalCents = parseEurosToCents(inputs.goal, MAX_GOAL_CENTS);
  if (goalCents === null || goalCents <= 0) {
    errors.goal = "Escreve um objetivo maior do que zero, por exemplo 3000 ou 3000,00.";
  }

  const alreadySavedCents = inputs.alreadySaved.trim() === "" ? 0 : parseEurosToCents(inputs.alreadySaved, MAX_GOAL_CENTS);
  if (alreadySavedCents === null) {
    errors.alreadySaved = "Escreve um valor maior ou igual a zero, por exemplo 0 ou 300,00.";
  }

  let monthlyContributionCents: number | null = null;
  let months: number | null = null;

  if (inputs.mode === "por-mes") {
    monthlyContributionCents = parseEurosToCents(inputs.monthlyContribution, MAX_GOAL_CENTS);
    if (monthlyContributionCents === null || monthlyContributionCents <= 0) {
      errors.monthlyContribution = "Escreve um valor maior do que zero, por exemplo 150 ou 150,00.";
    }
  } else {
    months = parsePositiveInteger(inputs.months, MAX_MONTHS);
    if (months === null) {
      errors.months = `Escreve um número de meses entre 1 e ${MAX_MONTHS}.`;
    }
  }

  if (Object.keys(errors).length > 0 || goalCents === null || alreadySavedCents === null) {
    return { ok: false, errors };
  }

  const remainingCents = Math.max(0, goalCents - alreadySavedCents);

  if (inputs.mode === "por-mes" && monthlyContributionCents !== null) {
    const monthsNeeded = calculateMonthsToReachGoal(remainingCents, monthlyContributionCents);
    if (monthsNeeded === null || monthsNeeded > MAX_MONTHS) {
      return {
        ok: false,
        errors: { monthlyContribution: "Com este valor mensal, o objetivo demoraria tempo a mais a ser simulado. Tenta um valor maior." },
      };
    }
    return {
      ok: true,
      result: {
        goalCents,
        alreadySavedCents,
        remainingCents,
        monthlyContributionCents,
        months: monthsNeeded,
        estimatedDateLabel: formatEstimatedDate(monthsNeeded),
        series: buildSavingsPlanSeries(alreadySavedCents, monthlyContributionCents, monthsNeeded, goalCents),
      },
    };
  }

  if (months !== null) {
    const requiredMonthlyCents = calculateMonthlyContribution(remainingCents, months);
    return {
      ok: true,
      result: {
        goalCents,
        alreadySavedCents,
        remainingCents,
        monthlyContributionCents: requiredMonthlyCents,
        months,
        estimatedDateLabel: formatEstimatedDate(months),
        series: buildSavingsPlanSeries(alreadySavedCents, requiredMonthlyCents, months, goalCents),
      },
    };
  }

  // Estado inatingível: um dos dois ramos acima cobre sempre `inputs.mode`.
  return { ok: false, errors };
}
