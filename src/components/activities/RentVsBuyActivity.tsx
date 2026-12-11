import { useState } from "react";
import type { RentVsBuyActivityConfig } from "../../types";
import { calculateLoanInstallment, calculateRentVsBuy } from "../../utils/financialMath";
import { formatCents, formatPercent } from "../../utils/money";
import { LineChart } from "../LineChart";
import "../../styles/Estilo-atividades/RentVsBuyActivity.css";

type RentVsBuyActivityProps = {
  config: RentVsBuyActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Compara o custo total acumulado de arrendar com o de comprar casa, numa
 * janela de tempo fixa. Mostra a evolução ano a ano num gráfico de duas
 * linhas e uma tabela equivalente, e pergunta qual opção fica mais barata
 * no fim da janela considerada.
 */
export function RentVsBuyActivity({ config, completed, onComplete }: RentVsBuyActivityProps) {
  const [answered, setAnswered] = useState(false);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);

  const { paymentCents: monthlyLoanPaymentCents } = calculateLoanInstallment(
    Math.round((config.homePriceCents * (100 - config.downPaymentPercent)) / 100),
    config.annualRatePercent,
    config.loanMonths,
  );

  const { yearByYear, totalRentCents, totalBuyCents } = calculateRentVsBuy(
    config.years,
    config.initialMonthlyRentCents,
    config.annualRentIncreasePercent,
    config.homePriceCents,
    config.downPaymentPercent,
    config.initialCostsPercent,
    monthlyLoanPaymentCents,
    config.monthlyCondominiumCents,
    config.annualMaintenanceCents,
    config.annualImiCents,
  );

  const buyingIsCheaper = totalBuyCents < totalRentCents;

  const handleAnswer = (userSaysBuyingIsCheaper: boolean): void => {
    setAnswered(true);
    const correct = userSaysBuyingIsCheaper === buyingIsCheaper;
    setAnswerWasCorrect(correct);
    if (correct) onComplete(true);
  };

  const xLabels = yearByYear.map((row) => `Ano ${row.year}`);

  return (
    <div className="rent-vs-buy-activity">
      <dl className="rent-vs-buy-activity__facts">
        <div>
          <dt>Renda mensal inicial</dt>
          <dd>{formatCents(config.initialMonthlyRentCents)}</dd>
        </div>
        <div>
          <dt>Aumento anual da renda</dt>
          <dd>{formatPercent(config.annualRentIncreasePercent)}</dd>
        </div>
        <div>
          <dt>Preço da casa</dt>
          <dd>{formatCents(config.homePriceCents)}</dd>
        </div>
        <div>
          <dt>Entrada + custos iniciais</dt>
          <dd>{formatPercent(config.downPaymentPercent + config.initialCostsPercent)} do preço</dd>
        </div>
        <div>
          <dt>Prestação mensal do crédito</dt>
          <dd>{formatCents(monthlyLoanPaymentCents)}</dd>
        </div>
        <div>
          <dt>Janela de tempo considerada</dt>
          <dd>
            {config.years} ano{config.years === 1 ? "" : "s"}
          </dd>
        </div>
      </dl>

      <LineChart
        title={`Custo acumulado: arrendar vs. comprar, ao longo de ${config.years} anos`}
        xLabels={xLabels}
        series={[
          {
            id: "arrendar",
            label: "Arrendar (acumulado)",
            colorVar: "--color-secondary",
            dashArray: "6 4",
            markerShape: "square",
            points: yearByYear.map((row) => ({
              x: `Ano ${row.year}`,
              y: row.cumulativeRentCents,
              displayValue: formatCents(row.cumulativeRentCents),
            })),
          },
          {
            id: "comprar",
            label: "Comprar (acumulado)",
            colorVar: "--color-primary",
            markerShape: "circle",
            points: yearByYear.map((row) => ({
              x: `Ano ${row.year}`,
              y: row.cumulativeBuyCents,
              displayValue: formatCents(row.cumulativeBuyCents),
            })),
          },
        ]}
      />

      <table className="rent-vs-buy-activity__table">
        <caption className="visually-hidden">Custo acumulado ano a ano, arrendar vs. comprar</caption>
        <thead>
          <tr>
            <th scope="col">Ano</th>
            <th scope="col">Arrendar (acumulado)</th>
            <th scope="col">Comprar (acumulado)</th>
          </tr>
        </thead>
        <tbody>
          {yearByYear.map((row) => (
            <tr key={row.year}>
              <td>{row.year}</td>
              <td>{formatCents(row.cumulativeRentCents)}</td>
              <td>{formatCents(row.cumulativeBuyCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="rent-vs-buy-activity__total">
        No fim de {config.years} anos: {formatCents(totalRentCents)} arrendando vs.{" "}
        <strong>{formatCents(totalBuyCents)}</strong> comprando.
      </p>

      {!completed && (
        <div className="rent-vs-buy-activity__question">
          <p>Nesta janela de tempo, qual das duas opções tem um custo total mais baixo?</p>
          <div className="rent-vs-buy-activity__answer-buttons">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(true)}>
              Comprar
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(false)}>
              Arrendar
            </button>
          </div>
        </div>
      )}

      {answered && (
        <p
          aria-live="polite"
          className={`rent-vs-buy-activity__feedback ${
            answerWasCorrect ? "rent-vs-buy-activity__feedback--ok" : "rent-vs-buy-activity__feedback--retry"
          }`}
        >
          {answerWasCorrect
            ? "Certo! Compara os totais na tabela — mas lembra-te de que este resultado muda com o prazo considerado, a taxa de juro e a evolução das rendas."
            : "Ainda não é isso — compara o valor total acumulado no fim da tabela e tenta outra vez."}
        </p>
      )}

      <p className="rent-vs-buy-activity__note">
        Nota: estes valores são fictícios e ilustrativos, apenas para explicar o conceito. Não são uma recomendação
        sobre arrendar ou comprar casa — essa decisão depende de muitos fatores pessoais.
      </p>
    </div>
  );
}
