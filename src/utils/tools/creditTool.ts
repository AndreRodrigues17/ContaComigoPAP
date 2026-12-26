import {
  calculateEffortRate,
  calculateLoanInstallment,
  summarizeLoanScheduleByYear,
  type LoanInstallmentRow,
  type LoanYearSummary,
} from "../financialMath";
import { parseEurosDetailed, parsePercentDetailed, parsePositiveIntegerDetailed } from "../money";
import { euroMessage, percentMessage, wholeNumberMessage } from "./fieldMessages";
import type { CalculationOutcome } from "./types";

export type CreditTermUnit = "meses" | "anos";

export type CreditRawInputs = {
  principal: string;
  ratePercent: string;
  term: string;
  termUnit: CreditTermUnit;
  monthlyIncome: string;
};

export const CREDIT_DEFAULT_INPUTS: CreditRawInputs = {
  principal: "10000",
  ratePercent: "7",
  term: "5",
  termUnit: "anos",
  monthlyIncome: "1400",
};

export type CreditResult = {
  principalCents: number;
  ratePercent: number;
  months: number;
  paymentCents: number;
  totalPaidCents: number;
  totalInterestCents: number;
  effortRatePercent: number | null;
  yearByYear: LoanYearSummary[];
  /** Prestações mês a mês (tabela "Ver por: Meses"). */
  schedule: LoanInstallmentRow[];
};

const MAX_PRINCIPAL_CENTS = 100_000_000_00;
const MAX_MONTHS = 600;
const MAX_YEARS = 50;
const MAX_RATE_PERCENT = 1000; // limite largo, só para apanhar erros de digitação.

/**
 * Valida e calcula o resultado do simulador de crédito. Reutiliza
 * `calculateLoanInstallment` (Fase 4/5, trata a taxa 0 % sem alterações
 * necessárias) e `calculateEffortRate` (Fase 5), mais o novo agregador
 * `summarizeLoanScheduleByYear` para a tabela e o gráfico resumidos.
 */
export function calculateCreditTool(inputs: CreditRawInputs): CalculationOutcome<CreditRawInputs, CreditResult> {
  const errors: Partial<Record<keyof CreditRawInputs, string>> = {};

  const principal = parseEurosDetailed(inputs.principal, { maxCents: MAX_PRINCIPAL_CENTS });
  if (!principal.ok) errors.principal = euroMessage(principal.problem, "o montante", "10000");

  const rate = parsePercentDetailed(inputs.ratePercent, MAX_RATE_PERCENT);
  if (!rate.ok) errors.ratePercent = percentMessage(rate.problem, "a taxa", "7", MAX_RATE_PERCENT);

  const inYears = inputs.termUnit === "anos";
  const term = parsePositiveIntegerDetailed(inputs.term, inYears ? MAX_YEARS : MAX_MONTHS);
  if (!term.ok) {
    errors.term = inYears
      ? wholeNumberMessage(term.problem, "anos", "5", MAX_YEARS, `${MAX_YEARS} anos`)
      : wholeNumberMessage(term.problem, "meses", "60", MAX_MONTHS, `${MAX_MONTHS} meses (50 anos)`);
  }

  // Rendimento opcional: vazio = sem taxa de esforço.
  const hasIncome = inputs.monthlyIncome.trim() !== "";
  const income = hasIncome ? parseEurosDetailed(inputs.monthlyIncome, { maxCents: MAX_PRINCIPAL_CENTS }) : null;
  if (income !== null && !income.ok) {
    errors.monthlyIncome =
      income.problem === "zero"
        ? "O rendimento tem de ser maior do que zero. Se não quiseres calcular a taxa de esforço, deixa em branco."
        : euroMessage(income.problem, "o rendimento", "1400");
  }

  // Qualquer erro impede o resultado (antes, montante 0 dava prestação 0 e
  // um rendimento inválido era ignorado sem aviso).
  if (!principal.ok || !rate.ok || !term.ok || (income !== null && !income.ok)) {
    return { ok: false, errors };
  }

  const principalCents = principal.value;
  const ratePercent = rate.value;
  const termValue = term.value;
  const monthlyIncomeCents = income !== null && income.ok ? income.value : null;

  const months = inputs.termUnit === "anos" ? termValue * 12 : termValue;
  const { paymentCents, totalPaidCents, totalInterestCents, schedule } = calculateLoanInstallment(
    principalCents,
    ratePercent,
    months,
  );

  const effortRatePercent =
    monthlyIncomeCents !== null && monthlyIncomeCents > 0 ? calculateEffortRate(paymentCents, monthlyIncomeCents) : null;

  return {
    ok: true,
    result: {
      principalCents,
      ratePercent,
      months,
      paymentCents,
      totalPaidCents,
      totalInterestCents,
      effortRatePercent,
      yearByYear: summarizeLoanScheduleByYear(schedule),
      schedule,
    },
  };
}
