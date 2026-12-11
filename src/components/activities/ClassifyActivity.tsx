import { useState } from "react";
import type { ClassifyActivityConfig } from "../../types";
import "../../styles/Estilo-atividades/ClassifyActivity.css";

type ClassifyActivityProps = {
  config: ClassifyActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

type ItemState = "pending" | "correct" | "incorrect";

/**
 * Atividade de classificação: a criança escolhe, por toque/clique, a categoria
 * certa para cada item (sem drag and drop). Fica concluída quando todos os
 * itens estiverem classificados corretamente.
 */
export function ClassifyActivity({ config, completed, onComplete }: ClassifyActivityProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleChoose = (itemId: string, categoryId: string): void => {
    const next = { ...answers, [itemId]: categoryId };
    setAnswers(next);

    const item = config.items.find((candidate) => candidate.id === itemId);
    const allCorrect =
      item?.correctCategoryId === categoryId &&
      config.items.every((candidate) => {
        const chosen = candidate.id === itemId ? categoryId : next[candidate.id];
        return chosen === candidate.correctCategoryId;
      });

    if (allCorrect) onComplete(true);
  };

  const getState = (itemId: string): ItemState => {
    const chosen = answers[itemId];
    if (chosen === undefined) return "pending";
    const item = config.items.find((candidate) => candidate.id === itemId);
    return item?.correctCategoryId === chosen ? "correct" : "incorrect";
  };

  return (
    <div className="classify-activity">
      <ul className="classify-activity__list">
        {config.items.map((item) => {
          const state = getState(item.id);
          return (
            <li
              className={`classify-activity__item classify-activity__item--${state}`}
              key={item.id}
            >
              <span className="classify-activity__label">{item.label}</span>
              <div className="classify-activity__choices" role="group" aria-label={`Classificar: ${item.label}`}>
                {config.categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className={`btn btn--sm ${
                      answers[item.id] === category.id ? "btn--primary" : "btn--outline"
                    }`}
                    onClick={() => handleChoose(item.id, category.id)}
                    disabled={completed}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
              <span aria-live="polite" className="classify-activity__feedback">
                {state === "correct" && "Certo!"}
                {state === "incorrect" && "Ainda não é isso, tenta outra vez."}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
