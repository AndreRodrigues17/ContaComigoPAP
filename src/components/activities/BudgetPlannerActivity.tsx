import { useState } from "react";
import type { BudgetPlannerActivityConfig } from "../../types";
import { formatCents } from "../../utils/money";
import { DistributionBar } from "../DistributionBar";
import "../../styles/Estilo-atividades/BudgetPlannerActivity.css";

type BudgetPlannerActivityProps = {
  config: BudgetPlannerActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

const STEP_CENTS = 100;
const CATEGORY_COLOR_VARS = ["--color-primary", "--color-secondary", "--color-accent", "--color-success"];

/**
 * Monta um orçamento distribuindo um valor total por categorias, respeitando
 * limites máximos por categoria quando definidos.
 */
export function BudgetPlannerActivity({ config, completed, onComplete }: BudgetPlannerActivityProps) {
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(config.categories.map((category) => [category.id, 0])),
  );

  const distributed = Object.values(values).reduce((sum, value) => sum + value, 0);
  const remaining = config.totalCents - distributed;
  const isExact = remaining === 0;
  const exceedsAnyLimit = config.categories.some(
    (category) => category.maxCents !== undefined && (values[category.id] ?? 0) > category.maxCents,
  );

  const changeValue = (categoryId: string, deltaCents: number): void => {
    if (completed) return;
    setValues((current) => {
      const currentValue = current[categoryId] ?? 0;
      const nextValue = Math.max(0, currentValue + deltaCents);
      const others = Object.entries(current)
        .filter(([id]) => id !== categoryId)
        .reduce((sum, [, value]) => sum + value, 0);
      if (others + nextValue > config.totalCents) return current;
      return { ...current, [categoryId]: nextValue };
    });
  };

  const handleConfirm = (): void => {
    if (isExact && !exceedsAnyLimit) onComplete(true);
  };

  return (
    <div className="budget-planner-activity">
      <p className="budget-planner-activity__total">
        Orçamento total: <strong>{formatCents(config.totalCents)}</strong>
      </p>

      <DistributionBar
        totalCents={config.totalCents}
        segments={config.categories.map((category, index) => ({
          id: category.id,
          label: category.label,
          cents: values[category.id] ?? 0,
          colorVar: CATEGORY_COLOR_VARS[index % CATEGORY_COLOR_VARS.length],
        }))}
      />

      <ul className="budget-planner-activity__list">
        {config.categories.map((category) => {
          const value = values[category.id] ?? 0;
          const overLimit = category.maxCents !== undefined && value > category.maxCents;
          return (
            <li key={category.id} className="budget-planner-activity__category">
              <div className="budget-planner-activity__category-header">
                <span>
                  {category.label}
                  {category.maxCents !== undefined && (
                    <span className="budget-planner-activity__limit"> (máx. {formatCents(category.maxCents)})</span>
                  )}
                </span>
                <strong className={overLimit ? "budget-planner-activity__value--over" : ""}>
                  {formatCents(value)}
                </strong>
              </div>
              <div className="budget-planner-activity__controls">
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => changeValue(category.id, -STEP_CENTS)}
                  disabled={completed || value <= 0}
                  aria-label={`Diminuir valor de ${category.label}`}
                >
                  − 1 €
                </button>
                <button
                  type="button"
                  className="btn btn--outline btn--sm"
                  onClick={() => changeValue(category.id, STEP_CENTS)}
                  disabled={completed || remaining <= 0}
                  aria-label={`Aumentar valor de ${category.label}`}
                >
                  + 1 €
                </button>
              </div>
              {overLimit && (
                <p className="budget-planner-activity__warning" role="alert">
                  Ultrapassaste o limite desta categoria.
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <p aria-live="polite" className="budget-planner-activity__status">
        {isExact
          ? "Distribuíste o valor todo. "
          : remaining > 0
            ? `Ainda faltam ${formatCents(remaining)} para distribuir. `
            : `Passaste ${formatCents(Math.abs(remaining))} do total. `}
        {exceedsAnyLimit && "Há categorias acima do limite."}
      </p>

      {!completed && (
        <button type="button" className="btn btn--primary" onClick={handleConfirm} disabled={!isExact || exceedsAnyLimit}>
          Confirmar orçamento
        </button>
      )}
    </div>
  );
}
