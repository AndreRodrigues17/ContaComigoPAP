import { calculateMonthlyContribution, calculateMonthsToReachGoal, buildSavingsPlanSeries } from "../financialMath";
import { parseEurosDetailed, parsePositiveIntegerDetailed } from "../money";
import { euroMessage, wholeNumberMessage } from "./fieldMessages";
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
const MAX_MONTHS = 1200; // 100 anos.

function formatEstimatedDate(monthsFromNow: number): string {
  const date = new Date();
  // Dia 1 antes de somar meses: a 31 de janeiro, "+1 mês" daria 3 de março.
  date.setDate(1);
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

  const goal = parseEurosDetailed(inputs.goal, { maxCents: MAX_GOAL_CENTS });
  if (!goal.ok) errors.goal = euroMessage(goal.problem, "o teu objetivo", "3000");

  // Vazio conta como zero: ainda não se poupou nada.
  const alreadySaved =
    inputs.alreadySaved.trim() === ""
      ? ({ ok: true, value: 0 } as const)
      : parseEurosDetailed(inputs.alreadySaved, { maxCents: MAX_GOAL_CENTS, allowZero: true });
  if (!alreadySaved.ok) errors.alreadySaved = euroMessage(alreadySaved.problem, "quanto já poupaste", "300");

  let monthlyContributionCents: number | null = null;
  let months: number | null = null;

  if (inputs.mode === "por-mes") {
    const monthly = parseEurosDetailed(inputs.monthlyContribution, { maxCents: MAX_GOAL_CENTS });
    if (monthly.ok) monthlyContributionCents = monthly.value;
    else errors.monthlyContribution = euroMessage(monthly.problem, "quanto poupas por mês", "150");
  } else {
    const parsedMonths = parsePositiveIntegerDetailed(inputs.months, MAX_MONTHS);
    if (parsedMonths.ok) months = parsedMonths.value;
    else errors.months = wholeNumberMessage(parsedMonths.problem, "meses", "18", MAX_MONTHS, `${MAX_MONTHS} meses (100 anos)`);
  }

  if (Object.keys(errors).length > 0 || !goal.ok || !alreadySaved.ok) {
    return { ok: false, errors };
  }

  const goalCents = goal.value;
  const alreadySavedCents = alreadySaved.value;

  // Objetivo já atingido: não há nada a calcular (dava "0 meses" ou "0,00 € por mês").
  if (alreadySavedCents >= goalCents) {
    return {
      ok: false,
      errors: { alreadySaved: "Já tens o objetivo todo poupado. Escreve um objetivo maior do que o valor já poupado." },
    };
  }

  const remainingCents = Math.max(0, goalCents - alreadySavedCents);

  if (inputs.mode === "por-mes" && monthlyContributionCents !== null) {
    const monthsNeeded = calculateMonthsToReachGoal(remainingCents, monthlyContributionCents);
    if (monthsNeeded === null || monthsNeeded > MAX_MONTHS) {
      return {
        ok: false,
        errors: { monthlyContribution: "Com este valor, demorarias mais de 100 anos. Experimenta um valor maior." },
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
