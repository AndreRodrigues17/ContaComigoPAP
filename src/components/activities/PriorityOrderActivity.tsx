import { useState } from "react";
import type { PriorityOrderActivityConfig } from "../../types";
import "../../styles/Estilo-atividades/PriorityOrderActivity.css";

type PriorityOrderActivityProps = {
  config: PriorityOrderActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Atividade de ordenar itens por prioridade usando botões subir/descer
 * (sem drag and drop, utilizável só com toque/clique e teclado).
 * A ordem é comparada com uma ordem de referência para dar feedback.
 */
export function PriorityOrderActivity({ config, completed, onComplete }: PriorityOrderActivityProps) {
  const [order, setOrder] = useState<string[]>(() => config.items.map((item) => item.id));
  const [checked, setChecked] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const getLabel = (id: string): string => config.items.find((item) => item.id === id)?.label ?? "";

  const move = (index: number, direction: -1 | 1): void => {
    if (completed) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= order.length) return;

    const next = [...order];
    [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
    setOrder(next);
    setChecked(false);
    setAnnouncement(`${getLabel(next[targetIndex])} moveu-se para a posição ${targetIndex + 1}.`);
  };

  // Uma ordenação é considerada boa se a posição de cada item não se
  // afastar mais do que 2 lugares da ordem de referência: permite alguma
  // liberdade de opinião sem exigir a ordem exata.
  const matchesReference = (): boolean =>
    order.every((id, index) => Math.abs(config.referenceOrder.indexOf(id) - index) <= 2);

  const handleCheck = (): void => {
    setChecked(true);
    if (matchesReference()) onComplete(true);
  };

  const isGoodOrder = checked && matchesReference();

  return (
    <div className="priority-order-activity">
      <ol className="priority-order-activity__list">
        {order.map((id, index) => (
          <li key={id} className="priority-order-activity__item">
            <span className="priority-order-activity__position" aria-hidden="true">
              {index + 1}
            </span>
            <span className="priority-order-activity__label">{getLabel(id)}</span>
            <div className="priority-order-activity__controls">
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => move(index, -1)}
                disabled={completed || index === 0}
                aria-label={`Subir "${getLabel(id)}"`}
              >
                ↑
              </button>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => move(index, 1)}
                disabled={completed || index === order.length - 1}
                aria-label={`Descer "${getLabel(id)}"`}
              >
                ↓
              </button>
            </div>
          </li>
        ))}
      </ol>

      <p aria-live="polite" className="visually-hidden">
        {announcement}
      </p>

      {!completed && (
        <button type="button" className="btn btn--primary" onClick={handleCheck}>
          Verificar ordem
        </button>
      )}

      {checked && (
        <p
          aria-live="polite"
          className={`priority-order-activity__feedback ${
            isGoodOrder ? "priority-order-activity__feedback--ok" : "priority-order-activity__feedback--retry"
          }`}
        >
          {isGoodOrder
            ? `Boa organização! ${config.explanation}`
            : "Ainda dá para melhorar a ordem. Pensa no que é mais urgente primeiro e tenta outra vez."}
        </p>
      )}
    </div>
  );
}
