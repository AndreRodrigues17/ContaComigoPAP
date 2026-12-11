import { useState } from "react";
import type { PriceChangeActivityConfig } from "../../types";
import { calculatePercentChange, calculatePurchasingPower } from "../../utils/financialMath";
import { formatCents, formatPercent } from "../../utils/money";
import { BarChart } from "../BarChart";
import "../../styles/Estilo-atividades/PriceChangeActivity.css";

type PriceChangeActivityProps = {
  config: PriceChangeActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * "Quanto custava antes?": compara o preço de um cesto de produtos em dois
 * anos diferentes e mostra o poder de compra de um valor fixo em cada ano.
 * O aluno confirma se percebeu a ideia (perda de poder de compra) através
 * de uma pergunta simples de sim/não sobre o total do cesto.
 */
export function PriceChangeActivity({ config, completed, onComplete }: PriceChangeActivityProps) {
  const [answered, setAnswered] = useState(false);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);

  const totalThenCents = config.products.reduce((sum, product) => sum + product.priceThenCents, 0);
  const totalNowCents = config.products.reduce((sum, product) => sum + product.priceNowCents, 0);
  const totalChangePercent = calculatePercentChange(totalThenCents, totalNowCents);
  const basketGotMoreExpensive = totalNowCents > totalThenCents;

  const powerThen = calculatePurchasingPower(config.fixedAmountCents, totalThenCents);
  const powerNow = calculatePurchasingPower(config.fixedAmountCents, totalNowCents);

  const handleAnswer = (userSaysMoreExpensive: boolean): void => {
    setAnswered(true);
    const correct = userSaysMoreExpensive === basketGotMoreExpensive;
    setAnswerWasCorrect(correct);
    if (correct) onComplete(true);
  };

  return (
    <div className="price-change-activity">
      <table className="price-change-activity__table">
        <caption className="visually-hidden">
          Preços do cesto de produtos em {config.yearThen} e em {config.yearNow}
        </caption>
        <thead>
          <tr>
            <th scope="col">Produto</th>
            <th scope="col">{config.yearThen}</th>
            <th scope="col">{config.yearNow}</th>
          </tr>
        </thead>
        <tbody>
          {config.products.map((product) => (
            <tr key={product.id}>
              <td>{product.label}</td>
              <td>{formatCents(product.priceThenCents)}</td>
              <td>{formatCents(product.priceNowCents)}</td>
            </tr>
          ))}
          <tr className="price-change-activity__total-row">
            <td>Total do cesto</td>
            <td>{formatCents(totalThenCents)}</td>
            <td>{formatCents(totalNowCents)}</td>
          </tr>
        </tbody>
      </table>

      <BarChart
        title={`Total do cesto: ${config.yearThen} vs. ${config.yearNow}`}
        bars={[
          { id: "then", label: String(config.yearThen), value: totalThenCents, displayValue: formatCents(totalThenCents) },
          { id: "now", label: String(config.yearNow), value: totalNowCents, displayValue: formatCents(totalNowCents) },
        ]}
      />

      {totalChangePercent !== null && (
        <p className="price-change-activity__variation">
          O cesto {basketGotMoreExpensive ? "ficou" : "ficou menos caro,"}{" "}
          {basketGotMoreExpensive && "mais caro,"} uma variação de {formatPercent(Math.abs(totalChangePercent))}
          {basketGotMoreExpensive ? " mais caro." : " mais barato."}
        </p>
      )}

      <div className="price-change-activity__power">
        <p className="price-change-activity__power-title">
          Com {formatCents(config.fixedAmountCents)} conseguias comprar:
        </p>
        <ul>
          <li>
            Em {config.yearThen}: {powerThen} cesto{powerThen === 1 ? "" : "s"} completo{powerThen === 1 ? "" : "s"}
          </li>
          <li>
            Em {config.yearNow}: {powerNow} cesto{powerNow === 1 ? "" : "s"} completo{powerNow === 1 ? "" : "s"}
          </li>
        </ul>
      </div>

      {!completed && (
        <div className="price-change-activity__question">
          <p>Achas que este cesto de produtos ficou mais caro ao longo do tempo?</p>
          <div className="price-change-activity__answer-buttons">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(true)}>
              Sim, ficou mais caro
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(false)}>
              Não, ficou mais barato
            </button>
          </div>
        </div>
      )}

      {answered && (
        <p
          aria-live="polite"
          className={`price-change-activity__feedback ${
            answerWasCorrect ? "price-change-activity__feedback--ok" : "price-change-activity__feedback--retry"
          }`}
        >
          {answerWasCorrect
            ? "Certo! É por isso que o dinheiro parado pode perder poder de compra ao longo do tempo."
            : "Ainda não é isso — compara os totais na tabela e tenta outra vez."}
        </p>
      )}
    </div>
  );
}
