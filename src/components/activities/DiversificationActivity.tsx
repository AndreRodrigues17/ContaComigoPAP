import { useState } from "react";
import type { DiversificationActivityConfig } from "../../types";
import { calculatePortfolioScenarios } from "../../utils/financialMath";
import { formatCents } from "../../utils/money";
import { BarChart } from "../BarChart";
import "../../styles/Estilo-atividades/DiversificationActivity.css";

type DiversificationActivityProps = {
  config: DiversificationActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Compara o resultado de uma carteira concentrada com uma carteira
 * diversificada ao longo de cenários de mercado fixos e fictícios. O
 * aluno confirma se percebeu que a diversificação reduz os extremos
 * (menos perda no cenário mau, mas também menos ganho no cenário bom).
 */
export function DiversificationActivity({ config, completed, onComplete }: DiversificationActivityProps) {
  const [answered, setAnswered] = useState(false);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);

  const concentratedResults = calculatePortfolioScenarios(config.concentratedPortfolio, config.scenarios);
  const diversifiedResults = calculatePortfolioScenarios(config.diversifiedPortfolio, config.scenarios);

  const worstConcentrated = Math.min(...concentratedResults.map((result) => result.changeCents));
  const worstDiversified = Math.min(...diversifiedResults.map((result) => result.changeCents));
  // A diversificação é considerada "mais segura" se a maior perda possível for menor (menos negativa).
  const diversificationIsSafer = worstDiversified > worstConcentrated;

  const handleAnswer = (userSaysDiversifiedIsSafer: boolean): void => {
    setAnswered(true);
    const correct = userSaysDiversifiedIsSafer === diversificationIsSafer;
    setAnswerWasCorrect(correct);
    if (correct) onComplete(true);
  };

  return (
    <div className="diversification-activity">
      <p className="diversification-activity__intro">
        Capital investido: <strong>{formatCents(config.totalInvestedCents)}</strong>, de duas formas diferentes.
      </p>

      <table className="diversification-activity__table">
        <caption className="visually-hidden">Resultado das duas carteiras em cada cenário de mercado</caption>
        <thead>
          <tr>
            <th scope="col">Cenário</th>
            <th scope="col">Carteira concentrada</th>
            <th scope="col">Carteira diversificada</th>
          </tr>
        </thead>
        <tbody>
          {config.scenarios.map((scenario, index) => (
            <tr key={scenario.id}>
              <td>{scenario.label}</td>
              <td>{formatCents(concentratedResults[index].resultCents)}</td>
              <td>{formatCents(diversifiedResults[index].resultCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="diversification-activity__charts">
        <BarChart
          title="Carteira concentrada, por cenário"
          colorVar="--color-secondary"
          bars={concentratedResults.map((result) => ({
            id: result.scenarioId,
            label: result.scenarioLabel,
            value: result.resultCents,
            displayValue: formatCents(result.resultCents),
          }))}
        />
        <BarChart
          title="Carteira diversificada, por cenário"
          colorVar="--color-primary"
          bars={diversifiedResults.map((result) => ({
            id: result.scenarioId,
            label: result.scenarioLabel,
            value: result.resultCents,
            displayValue: formatCents(result.resultCents),
          }))}
        />
      </div>

      {!completed && (
        <div className="diversification-activity__question">
          <p>No cenário mau, qual das duas carteiras perde menos dinheiro?</p>
          <div className="diversification-activity__answer-buttons">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(true)}>
              A carteira diversificada
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(false)}>
              A carteira concentrada
            </button>
          </div>
        </div>
      )}

      {answered && (
        <p
          aria-live="polite"
          className={`diversification-activity__feedback ${
            answerWasCorrect ? "diversification-activity__feedback--ok" : "diversification-activity__feedback--retry"
          }`}
        >
          {answerWasCorrect
            ? "Certo! Diversificar reduz os extremos: perde-se menos no cenário mau, mas também se ganha menos no cenário bom. É o preço de reduzir o risco."
            : "Ainda não é isso — compara os valores no cenário mau na tabela e tenta outra vez."}
        </p>
      )}

      <p className="diversification-activity__note">
        Nota: estes são cenários fictícios e ilustrativos, para explicar o conceito de diversificação. Rendimentos
        passados não garantem resultados futuros, e isto não é uma recomendação de investimento.
      </p>
    </div>
  );
}
