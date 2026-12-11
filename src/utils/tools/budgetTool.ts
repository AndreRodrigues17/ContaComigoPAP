import { calculateBudgetSummary, type BudgetExpenseInput, type BudgetSummary } from "../financialMath";
import { parseEurosToCents } from "../money";

export type { BudgetExpenseInput, BudgetExpenseType } from "../financialMath";

export const BUDGET_MAX_EXPENSES = 20;

export const BUDGET_DEFAULT_INCOME = "1200";

export const BUDGET_DEFAULT_EXPENSES: BudgetExpenseInput[] = [
  { id: "despesa-1", name: "Renda ou prestação da casa", amountCents: 45000, type: "fixa" },
  { id: "despesa-2", name: "Alimentação", amountCents: 25000, type: "variavel" },
  { id: "despesa-3", name: "Transportes", amountCents: 8000, type: "variavel" },
  { id: "despesa-4", name: "Lazer", amountCents: 6000, type: "ocasional" },
];

export type BudgetExpenseRow = {
  id: string;
  name: string;
  amount: string;
  type: BudgetExpenseInput["type"];
};

export type BudgetToolResult = {
  incomeCents: number;
  summary: BudgetSummary;
};

/**
 * Valida a lista de despesas e o rendimento, e calcula o resumo do
 * orçamento. Linhas com nome vazio ou valor inválido são ignoradas no
 * cálculo (mas assinaladas como erro), para o utilizador poder ir
 * preenchendo a lista sem que uma linha incompleta bloqueie tudo.
 */
export function calculateBudgetTool(
  incomeRaw: string,
  rows: BudgetExpenseRow[],
): { ok: true; result: BudgetToolResult } | { ok: false; incomeError?: string; rowErrors: Record<string, string> } {
  const MAX_AMOUNT_CENTS = 100_000_000_00;
  const incomeCents = parseEurosToCents(incomeRaw, MAX_AMOUNT_CENTS);
  const rowErrors: Record<string, string> = {};

  const validExpenses: BudgetExpenseInput[] = [];
  for (const row of rows) {
    if (row.name.trim() === "" && row.amount.trim() === "") continue; // linha ainda vazia: ignora, sem erro.
    const amountCents = parseEurosToCents(row.amount, MAX_AMOUNT_CENTS);
    if (row.name.trim() === "") {
      rowErrors[row.id] = "Escreve um nome para esta despesa.";
      continue;
    }
    if (amountCents === null || amountCents < 0) {
      rowErrors[row.id] = "Escreve um valor maior ou igual a zero, por exemplo 50 ou 50,00.";
      continue;
    }
    validExpenses.push({ id: row.id, name: row.name.trim(), amountCents, type: row.type });
  }

  if (incomeCents === null || incomeCents < 0) {
    return { ok: false, incomeError: "Escreve um rendimento maior ou igual a zero, por exemplo 1200 ou 1200,00.", rowErrors };
  }

  if (Object.keys(rowErrors).length > 0) {
    return { ok: false, rowErrors };
  }

  return { ok: true, result: { incomeCents, summary: calculateBudgetSummary(incomeCents, validExpenses) } };
}
