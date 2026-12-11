import { useState } from "react";
import type { FinancialGoal, GoalsPlanActivityConfig } from "../../types";
import { calculateMonthlyContribution } from "../../utils/financialMath";
import { formatCents, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import "../../styles/Estilo-atividades/GoalsPlanActivity.css";

type GoalsPlanActivityProps = {
  config: GoalsPlanActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

const TERM_LABELS: Record<FinancialGoal["term"], string> = {
  curto: "Curto prazo",
  medio: "Médio prazo",
  longo: "Longo prazo",
};

/**
 * Plano de objetivos financeiros: para cada objetivo (curto, médio, longo
 * prazo) o aluno calcula quanto precisa de poupar por mês (valor ÷ prazo em
 * meses, arredondado para cima) e escreve o valor. No fim mostra o total
 * mensal necessário para todos os objetivos em simultâneo.
 */
export function GoalsPlanActivity({ config, completed, onComplete }: GoalsPlanActivityProps) {
  const [inputs, setInputs] = useState<Record<string, string>>(() =>
    Object.fromEntries(config.goals.map((goal) => [goal.id, ""])),
  );
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [checked, setChecked] = useState(false);

  const expectedByGoal = Object.fromEntries(
    config.goals.map((goal) => [goal.id, calculateMonthlyContribution(goal.targetCents, goal.months)]),
  );
  const totalMonthlyCents = Object.values(expectedByGoal).reduce((sum, value) => sum + value, 0);

  const handleChange = (goalId: string, value: string): void => {
    setInputs((current) => ({ ...current, [goalId]: value }));
    setChecked(false);
  };

  const handleCheck = (): void => {
    const nextErrors: Record<string, string | undefined> = {};
    let allValid = true;

    for (const goal of config.goals) {
      const parsed = parseEurosToCents(inputs[goal.id] ?? "");
      if (parsed === null || parsed <= 0) {
        nextErrors[goal.id] = "Escreve um valor maior do que zero, por exemplo 10 ou 12,50.";
        allValid = false;
      }
    }

    setErrors(nextErrors);
    if (!allValid) return;

    setChecked(true);
    const allCorrect = config.goals.every((goal) => parseEurosToCents(inputs[goal.id] ?? "") === expectedByGoal[goal.id]);
    if (allCorrect) onComplete(true);
  };

  const allCorrect =
    checked && config.goals.every((goal) => parseEurosToCents(inputs[goal.id] ?? "") === expectedByGoal[goal.id]);

  return (
    <div className="goals-plan-activity">
      <ul className="goals-plan-activity__list">
        {config.goals.map((goal) => {
          const isCorrectGoal = checked && parseEurosToCents(inputs[goal.id] ?? "") === expectedByGoal[goal.id];
          return (
            <li key={goal.id} className="goals-plan-activity__goal">
              <div className="goals-plan-activity__goal-header">
                <span className="goals-plan-activity__term">{TERM_LABELS[goal.term]}</span>
                <strong>{goal.label}</strong>
              </div>
              <p className="goals-plan-activity__goal-facts">
                Objetivo: {formatCents(goal.targetCents)} em {goal.months} meses
              </p>
              <EuroInput
                id={`objetivo-${goal.id}`}
                label="Quanto precisas de poupar por mês?"
                value={inputs[goal.id] ?? ""}
                onChange={(value) => handleChange(goal.id, value)}
                placeholder="0,00"
                errorMessage={errors[goal.id]}
                disabled={completed}
              />
              {checked && (
                <p
                  aria-live="polite"
                  className={`goals-plan-activity__goal-feedback ${
                    isCorrectGoal ? "goals-plan-activity__goal-feedback--ok" : "goals-plan-activity__goal-feedback--retry"
                  }`}
                >
                  {isCorrectGoal
                    ? "Certo!"
                    : `Ainda não é isso — precisas de ${formatCents(expectedByGoal[goal.id])} por mês.`}
                </p>
              )}
            </li>
          );
        })}
      </ul>

      {!completed && (
        <button type="button" className="btn btn--primary" onClick={handleCheck}>
          Verificar plano
        </button>
      )}

      {(checked || completed) && (
        <p aria-live="polite" className="goals-plan-activity__total">
          {allCorrect || completed
            ? `Muito bem! No total, precisas de poupar ${formatCents(totalMonthlyCents)} por mês para os 3 objetivos.`
            : "Corrige os valores assinalados e verifica outra vez."}
        </p>
      )}
    </div>
  );
}
