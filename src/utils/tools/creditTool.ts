import {
  calculateEffortRate,
  calculateLoanInstallment,
  summarizeLoanScheduleByYear,
  type LoanYearSummary,
} from "../financialMath";
import { parseEurosToCents, parsePercent, parsePositiveInteger } from "../money";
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
};

const MAX_PRINCIPAL_CENTS = 100_000_000_00;
const MAX_MONTHS = 600;

/**
 * Valida e calcula o resultado do simulador de crédito. Reutiliza
 * `calculateLoanInstallment` (Fase 4/5, trata a taxa 0 % sem alterações
 * necessárias) e `calculateEffortRate` (Fase 5), mais o novo agregador
 * `summarizeLoanScheduleByYear` para a tabela e o gráfico resumidos.
 */
export function calculateCreditTool(inputs: CreditRawInputs): CalculationOutcome<CreditRawInputs, CreditResult> {
  const errors: Partial<Record<keyof CreditRawInputs, string>> = {};

  const principalCents = parseEurosToCents(inputs.principal, MAX_PRINCIPAL_CENTS);
  if (principalCents === null || principalCents <= 0) {
    errors.principal = "Escreve um montante maior do que zero, por exemplo 10000 ou 10000,00.";
  }

  const ratePercent = parsePercent(inputs.ratePercent);
  if (ratePercent === null) {
    errors.ratePercent = "Escreve uma taxa entre 0% e 1000%, por exemplo 7 ou 7,5 (0 também é válido).";
  }

  const termValue = parsePositiveInteger(inputs.term, inputs.termUnit === "anos" ? 50 : MAX_MONTHS);
  if (termValue === null) {
    errors.term = inputs.termUnit === "anos" ? "Escreve um prazo entre 1 e 50 anos." : `Escreve um prazo entre 1 e ${MAX_MONTHS} meses.`;
  }

  const monthlyIncomeCents =
    inputs.monthlyIncome.trim() === "" ? null : parseEurosToCents(inputs.monthlyIncome, MAX_PRINCIPAL_CENTS);
  if (inputs.monthlyIncome.trim() !== "" && (monthlyIncomeCents === null || monthlyIncomeCents <= 0)) {
    errors.monthlyIncome = "Escreve um rendimento maior do que zero, ou deixa em branco se não quiseres calcular a taxa de esforço.";
  }

  if (principalCents === null || ratePercent === null || termValue === null) {
    return { ok: false, errors };
  }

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
    },
  };
}
