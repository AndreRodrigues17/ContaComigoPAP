import { useState } from "react";
import { EuroInput } from "../../money/EuroInput";
import { ResultSummary } from "../ResultSummary";
import { FormulaBox } from "../FormulaBox";
import { ToolLayout } from "../ToolLayout";
import { DistributionBar } from "../../DistributionBar";
import { formatCents, formatPercent } from "../../../utils/money";
import {
  BUDGET_DEFAULT_EXPENSES,
  BUDGET_DEFAULT_INCOME,
  BUDGET_MAX_EXPENSES,
  calculateBudgetTool,
  type BudgetExpenseRow,
  type BudgetExpenseType,
} from "../../../utils/tools/budgetTool";

const TYPE_LABELS: Record<BudgetExpenseType, string> = {
  fixa: "Fixa",
  variavel: "Variável",
  ocasional: "Ocasional",
};

const TYPE_COLOR_VARS: Record<BudgetExpenseType, string> = {
  fixa: "--color-primary",
  variavel: "--color-secondary",
  ocasional: "--color-accent",
};

let nextRowId = BUDGET_DEFAULT_EXPENSES.length + 1;

function createEmptyRow(): BudgetExpenseRow {
  nextRowId += 1;
  return { id: `despesa-${nextRowId}`, name: "", amount: "", type: "variavel" };
}

function toRawRows(): BudgetExpenseRow[] {
  return BUDGET_DEFAULT_EXPENSES.map((expense) => ({
    id: expense.id,
    name: expense.name,
    amount: (expense.amountCents / 100).toString().replace(".", ","),
    type: expense.type,
  }));
}

/**
 * Calculadora de orçamento: rendimento líquido mensal e uma lista
 * dinâmica de despesas (nome, valor, tipo). Reutiliza a barra de
 * distribuição (`DistributionBar`, Fase 3) e a nova função pura
 * `calculateBudgetSummary`, que generaliza a ideia do `budget-planner`
 * dos percursos (ali distribui-se um total fixo; aqui a lista de despesas
 * é livre e o saldo pode ser positivo ou negativo).
 */
export function BudgetSimulator() {
  const [income, setIncome] = useState(BUDGET_DEFAULT_INCOME);
  const [rows, setRows] = useState<BudgetExpenseRow[]>(toRawRows);

  const outcome = calculateBudgetTool(income, rows);

  const handleReset = (): void => {
    setIncome(BUDGET_DEFAULT_INCOME);
    setRows(toRawRows());
  };

  const updateRow = (id: string, changes: Partial<BudgetExpenseRow>): void => {
    setRows((current) => current.map((row) => (row.id === id ? { ...row, ...changes } : row)));
  };

  const addRow = (): void => {
    if (rows.length >= BUDGET_MAX_EXPENSES) return;
    setRows((current) => [...current, createEmptyRow()]);
  };

  const removeRow = (id: string): void => {
    setRows((current) => current.filter((row) => row.id !== id));
  };

  return (
    <ToolLayout
      onReset={handleReset}
      stickyResult={outcome.ok ? { label: "Saldo do mês", value: formatCents(outcome.result.summary.balanceCents) } : undefined}
      formSection={
        <>
          <EuroInput
            id="orcamento-rendimento"
            label="Rendimento líquido mensal"
            value={income}
            onChange={setIncome}
            errorMessage={!outcome.ok ? outcome.incomeError : undefined}
            placeholder="1200,00"
          />

          <div className="tool-expense-list">
            <p className="tool-expense-actions__title">Despesas</p>
            {rows.map((row, index) => {
              const rowError = !outcome.ok ? outcome.rowErrors[row.id] : undefined;
              const errorId = `despesa-erro-${row.id}`;
              // O erro da linha é do nome (quando está vazio) ou do valor.
              const nameHasError = rowError !== undefined && row.name.trim() === "";
              const amountHasError = rowError !== undefined && !nameHasError;
              return (
              <div className="tool-expense-row" key={row.id}>
                <div className="tool-expense-row__field tool-expense-row__field--name">
                  <label htmlFor={`despesa-nome-${row.id}`}>Nome</label>
                  <input
                    id={`despesa-nome-${row.id}`}
                    type="text"
                    value={row.name}
                    onChange={(event) => updateRow(row.id, { name: event.target.value })}
                    placeholder={`Despesa ${index + 1}`}
                    className={nameHasError ? "tool-expense-row__control--error" : undefined}
                    aria-invalid={nameHasError}
                    aria-describedby={nameHasError ? errorId : undefined}
                  />
                </div>
                <div className="tool-expense-row__field tool-expense-row__field--amount">
                  <label htmlFor={`despesa-valor-${row.id}`}>Valor</label>
                  {/* Igual ao campo do rendimento: o "€" fica dentro da caixa. */}
                  <div className="euro-input__field">
                    <input
                      id={`despesa-valor-${row.id}`}
                      type="text"
                      inputMode="decimal"
                      className={`tool-expense-row__amount${amountHasError ? " tool-expense-row__control--error" : ""}`}
                      value={row.amount}
                      onChange={(event) => updateRow(row.id, { amount: event.target.value })}
                      placeholder="0,00"
                      aria-invalid={amountHasError}
                      aria-describedby={amountHasError ? errorId : undefined}
                    />
                    <span className="euro-input__suffix" aria-hidden="true">
                      €
                    </span>
                  </div>
                </div>
                <div className="tool-expense-row__field tool-expense-row__field--type">
                  <label htmlFor={`despesa-tipo-${row.id}`}>Tipo</label>
                  <select
                    id={`despesa-tipo-${row.id}`}
                    value={row.type}
                    onChange={(event) => updateRow(row.id, { type: event.target.value as BudgetExpenseType })}
                  >
                    <option value="fixa">Fixa</option>
                    <option value="variavel">Variável</option>
                    <option value="ocasional">Ocasional</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => removeRow(row.id)}
                  aria-label={`Remover despesa ${row.name === "" ? index + 1 : row.name}`}
                >
                  Remover
                </button>
                {rowError !== undefined && (
                  <p className="tool-expense-row__error" id={errorId} role="alert">
                    {rowError}
                  </p>
                )}
              </div>
              );
            })}
          </div>

          <div className="tool-expense-actions">
            <button type="button" className="btn btn--primary btn--sm" onClick={addRow} disabled={rows.length >= BUDGET_MAX_EXPENSES}>
              Adicionar despesa
            </button>
            <p className="number-field__help">
              {rows.length} de {BUDGET_MAX_EXPENSES} despesas
            </p>
          </div>
        </>
      }
      resultsSection={
        outcome.ok ? (
          <>
            <ResultSummary
              title="Resultado"
              items={[
                {
                  id: "saldo",
                  label: "Saldo do mês",
                  value: formatCents(outcome.result.summary.balanceCents),
                  emphasis: true,
                  tone: outcome.result.summary.balanceCents < 0 ? "warning" : "positive",
                },
                { id: "despesas", label: "Total de despesas", value: formatCents(outcome.result.summary.totalExpensesCents) },
                { id: "taxa", label: "Taxa de poupança", value: formatPercent(outcome.result.summary.savingsRatePercent) },
              ]}
            >
              {outcome.result.summary.balanceCents < 0 && (
                <p className="tool-budget-alert" role="alert">
                  Atenção: as despesas ultrapassam o rendimento este mês.
                </p>
              )}
            </ResultSummary>

            {/* Sem despesas não há nada para dividir: a barra ficava vazia. */}
            {outcome.result.summary.totalExpensesCents > 0 && (
            <DistributionBar
              totalCents={outcome.result.summary.totalExpensesCents}
              segments={(Object.keys(TYPE_LABELS) as BudgetExpenseType[])
                .filter((type) => outcome.result.summary.totalsByType[type] > 0)
                .map((type) => ({
                  id: type,
                  label: `${TYPE_LABELS[type]} (${formatPercent(outcome.result.summary.percentByType[type])})`,
                  cents: outcome.result.summary.totalsByType[type],
                  colorVar: TYPE_COLOR_VARS[type],
                }))}
            />
            )}

            <p className="tool-budget-reference">
              Referência ilustrativa 50/30/20: cerca de 50% em despesas fixas essenciais, 30% em despesas
              variáveis/estilo de vida e 20% em poupança. É um ponto de partida, não uma regra.
            </p>
          </>
        ) : (
          <p className="tool-empty-state" role="status">
            Preenche o rendimento e pelo menos uma despesa válida para veres o resultado.
          </p>
        )
      }
      formulaSection={
        <FormulaBox
          formula="Saldo = Rendimento − Total de despesas · Taxa de poupança = Saldo ÷ Rendimento × 100"
          example={
            outcome.ok
              ? `Neste exemplo: ${formatCents(outcome.result.incomeCents)} − ${formatCents(
                  outcome.result.summary.totalExpensesCents,
                )} = ${formatCents(outcome.result.summary.balanceCents)} de saldo.`
              : "Preenche os valores para veres o exemplo com os teus números."
          }
        />
      }
    />
  );
}
