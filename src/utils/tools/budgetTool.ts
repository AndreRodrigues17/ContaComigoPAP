import { calculateBudgetSummary, type BudgetExpenseInput, type BudgetSummary } from "../financialMath";
import { parseEurosDetailed } from "../money";
import { euroMessage } from "./fieldMessages";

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
  const income = parseEurosDetailed(incomeRaw, { maxCents: MAX_AMOUNT_CENTS });
  const rowErrors: Record<string, string> = {};

  const validExpenses: BudgetExpenseInput[] = [];
  for (const row of rows) {
    if (row.name.trim() === "" && row.amount.trim() === "") continue; // linha ainda vazia: ignora, sem erro.
    // Uma despesa pode ser 0 (ex.: algo que este mês não pagaste).
    const amount = parseEurosDetailed(row.amount, { maxCents: MAX_AMOUNT_CENTS, allowZero: true });
    if (row.name.trim() === "") {
      rowErrors[row.id] = "Escreve um nome para esta despesa.";
      continue;
    }
    if (!amount.ok) {
      rowErrors[row.id] = euroMessage(amount.problem, "o valor desta despesa", "50");
      continue;
    }
    validExpenses.push({ id: row.id, name: row.name.trim(), amountCents: amount.value, type: row.type });
  }

  // Rendimento 0 não dá: a taxa de poupança (saldo ÷ rendimento) não se pode calcular.
  if (!income.ok) {
    const incomeError =
      income.problem === "zero" ? "O rendimento tem de ser maior do que zero." : euroMessage(income.problem, "o rendimento", "1200");
    return { ok: false, incomeError, rowErrors };
  }
  const incomeCents = income.value;

  if (Object.keys(rowErrors).length > 0) {
    return { ok: false, rowErrors };
  }

  return { ok: true, result: { incomeCents, summary: calculateBudgetSummary(incomeCents, validExpenses) } };
}
