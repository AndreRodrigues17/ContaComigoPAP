import { useState } from "react";
import type { BudgetChoiceActivityConfig } from "../../types";
import { formatCents } from "../../utils/money";
import "../../styles/Estilo-atividades/BudgetChoiceActivity.css";

type BudgetChoiceActivityProps = {
  config: BudgetChoiceActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Atividade "Tens X €": a criança escolhe itens sem ultrapassar o orçamento.
 * O saldo atualiza-se em tempo real; um botão confirma a escolha final.
 */
export function BudgetChoiceActivity({ config, completed, onComplete }: BudgetChoiceActivityProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const spent = config.items
    .filter((item) => selectedIds.includes(item.id))
    .reduce((sum, item) => sum + item.priceCents, 0);
  const remaining = config.budgetCents - spent;

  const toggleItem = (itemId: string, priceCents: number): void => {
    if (completed) return;
    const isSelected = selectedIds.includes(itemId);

    if (isSelected) {
      setSelectedIds((current) => current.filter((id) => id !== itemId));
      return;
    }

    if (priceCents > remaining) return; // não deixa ultrapassar o orçamento
    setSelectedIds((current) => [...current, itemId]);
  };

  const handleConfirm = (): void => {
    if (selectedIds.length > 0) onComplete(true);
  };

  return (
    <div className="budget-choice-activity">
      <p aria-live="polite" className="budget-choice-activity__balance">
        Saldo: <strong>{formatCents(remaining)}</strong> de {formatCents(config.budgetCents)}
      </p>

      <ul className="budget-choice-activity__list">
        {config.items.map((item) => {
          const isSelected = selectedIds.includes(item.id);
          const isAffordable = item.priceCents <= remaining || isSelected;
          return (
            <li key={item.id}>
              <button
                type="button"
                className={`budget-choice-activity__item ${isSelected ? "budget-choice-activity__item--selected" : ""}`}
                onClick={() => toggleItem(item.id, item.priceCents)}
                disabled={completed || !isAffordable}
                aria-pressed={isSelected}
              >
                <span>{item.label}</span>
                <span className="budget-choice-activity__price">{formatCents(item.priceCents)}</span>
                {isSelected && <span aria-hidden="true">✓</span>}
              </button>
            </li>
          );
        })}
      </ul>

      {!completed && (
        <button
          type="button"
          className="btn btn--primary"
          onClick={handleConfirm}
          disabled={selectedIds.length === 0}
        >
          Confirmar escolhas
        </button>
      )}
      {completed && (
        <p className="budget-choice-activity__done" aria-live="polite">
          Escolhas confirmadas! Gastaste {formatCents(spent)} e sobraram {formatCents(remaining)}.
        </p>
      )}
    </div>
  );
}
