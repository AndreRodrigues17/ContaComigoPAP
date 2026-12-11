import { useState } from "react";
import type { DebtStrategyActivityConfig } from "../../types";
import { simulateDebtPayoff } from "../../utils/financialMath";
import { formatCents, formatPercent } from "../../utils/money";
import "../../styles/Estilo-atividades/DebtStrategyActivity.css";

type DebtStrategyActivityProps = {
  config: DebtStrategyActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

const DEBT_STRATEGY_INPUTS = (config: DebtStrategyActivityConfig) =>
  config.debts.map((debt) => ({
    id: debt.id,
    balanceCents: debt.balanceCents,
    annualRatePercent: debt.annualRatePercent,
    minPaymentCents: debt.minPaymentCents,
  }));

/**
 * Compara duas estratégias de pagamento de várias dívidas fictícias em
 * simultâneo — "bola de neve" (menor saldo primeiro) e "avalanche" (maior
 * taxa primeiro) — com o mesmo orçamento mensal disponível para as duas.
 * Trata de forma defensiva os casos inválidos (orçamento insuficiente para
 * os mínimos, ou simulação que nunca terminaria num prazo realista).
 */
export function DebtStrategyActivity({ config, completed, onComplete }: DebtStrategyActivityProps) {
  const [answered, setAnswered] = useState(false);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);

  const debtInputs = DEBT_STRATEGY_INPUTS(config);
  const snowball = simulateDebtPayoff(debtInputs, config.monthlyBudgetCents, "bola-de-neve");
  const avalanche = simulateDebtPayoff(debtInputs, config.monthlyBudgetCents, "avalanche");

  const minimumRequiredCents = config.debts.reduce((sum, debt) => sum + debt.minPaymentCents, 0);

  if (snowball.status !== "ok" || avalanche.status !== "ok") {
    return (
      <div className="debt-strategy-activity">
        <p className="debt-strategy-activity__error" role="alert">
          {snowball.status === "orcamento-insuficiente" || avalanche.status === "orcamento-insuficiente"
            ? `Este orçamento mensal (${formatCents(config.monthlyBudgetCents)}) não chega sequer para pagar os valores mínimos de todas as dívidas (é preciso, no mínimo, ${formatCents(minimumRequiredCents)}). Não é possível simular o pagamento nestas condições.`
            : "Com estes valores, o pagamento das dívidas demoraria tempo a mais para ser simulado de forma útil. Tenta com um orçamento mensal maior."}
        </p>
      </div>
    );
  }

  const lessInterestStrategy = avalanche.totalInterestCents <= snowball.totalInterestCents ? "avalanche" : "bola-de-neve";

  const handleAnswer = (choice: "bola-de-neve" | "avalanche"): void => {
    setAnswered(true);
    const correct = choice === lessInterestStrategy;
    setAnswerWasCorrect(correct);
    if (correct) onComplete(true);
  };

  return (
    <div className="debt-strategy-activity">
      <p className="debt-strategy-activity__intro">
        Orçamento mensal disponível para pagar dívidas: <strong>{formatCents(config.monthlyBudgetCents)}</strong>
      </p>

      <table className="debt-strategy-activity__debts">
        <caption className="visually-hidden">Dívidas consideradas nesta simulação</caption>
        <thead>
          <tr>
            <th scope="col">Dívida</th>
            <th scope="col">Saldo em dívida</th>
            <th scope="col">Taxa de juro anual</th>
            <th scope="col">Pagamento mínimo</th>
          </tr>
        </thead>
        <tbody>
          {config.debts.map((debt) => (
            <tr key={debt.id}>
              <td>{debt.label}</td>
              <td>{formatCents(debt.balanceCents)}</td>
              <td>{formatPercent(debt.annualRatePercent)}</td>
              <td>{formatCents(debt.minPaymentCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <table className="debt-strategy-activity__comparison">
        <caption className="visually-hidden">Comparação entre as estratégias bola de neve e avalanche</caption>
        <thead>
          <tr>
            <th scope="col">Estratégia</th>
            <th scope="col">Meses até ficar sem dívidas</th>
            <th scope="col">Total pago</th>
            <th scope="col">Total de juros pagos</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Bola de neve (menor saldo primeiro)</td>
            <td>{snowball.months}</td>
            <td>{formatCents(snowball.totalPaidCents)}</td>
            <td>{formatCents(snowball.totalInterestCents)}</td>
          </tr>
          <tr>
            <td>Avalanche (maior taxa primeiro)</td>
            <td>{avalanche.months}</td>
            <td>{formatCents(avalanche.totalPaidCents)}</td>
            <td>{formatCents(avalanche.totalInterestCents)}</td>
          </tr>
        </tbody>
      </table>

      <p className="debt-strategy-activity__explanation">
        Na bola de neve, paga-se primeiro a dívida com o saldo mais pequeno — dá vitórias rápidas e ajuda a manter a
        motivação. Na avalanche, paga-se primeiro a dívida com a taxa de juro mais alta — é a opção matematicamente
        mais barata. As duas são válidas: a melhor é a que a pessoa consegue mesmo manter até ao fim.
      </p>

      {!completed && (
        <div className="debt-strategy-activity__question">
          <p>Qual das duas estratégias paga menos juros no total, neste exemplo?</p>
          <div className="debt-strategy-activity__answer-buttons">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer("bola-de-neve")}>
              Bola de neve
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer("avalanche")}>
              Avalanche
            </button>
          </div>
        </div>
      )}

      {answered && (
        <p
          aria-live="polite"
          className={`debt-strategy-activity__feedback ${
            answerWasCorrect ? "debt-strategy-activity__feedback--ok" : "debt-strategy-activity__feedback--retry"
          }`}
        >
          {answerWasCorrect
            ? `Certo! Neste exemplo, a estratégia "${
                lessInterestStrategy === "avalanche" ? "avalanche" : "bola de neve"
              }" paga menos juros no total — compara os valores na tabela.`
            : "Ainda não é isso — compara o total de juros pagos na tabela e tenta outra vez."}
        </p>
      )}
    </div>
  );
}
