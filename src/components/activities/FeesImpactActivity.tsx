import { useState } from "react";
import type { FeesImpactActivityConfig } from "../../types";
import { calculateCompoundInterest } from "../../utils/financialMath";
import { formatCents, formatPercent } from "../../utils/money";
import { LineChart } from "../LineChart";
import "../../styles/Estilo-atividades/FeesImpactActivity.css";

type FeesImpactActivityProps = {
  config: FeesImpactActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Compara o efeito de duas comissões de gestão diferentes (baixa vs. alta)
 * sobre o mesmo capital, taxa de retorno bruta e prazo, ao longo de vários
 * anos. A comissão anual é subtraída diretamente à taxa de retorno bruta
 * (aproximação didática habitual para ilustrar o efeito das comissões).
 */
export function FeesImpactActivity({ config, completed, onComplete }: FeesImpactActivityProps) {
  const [answered, setAnswered] = useState(false);
  const [answerWasCorrect, setAnswerWasCorrect] = useState(false);

  const lowFeeNetRatePercent = config.grossAnnualReturnPercent - config.lowFeePercent;
  const highFeeNetRatePercent = config.grossAnnualReturnPercent - config.highFeePercent;

  const lowFee = calculateCompoundInterest(config.capitalCents, lowFeeNetRatePercent, config.years);
  const highFee = calculateCompoundInterest(config.capitalCents, highFeeNetRatePercent, config.years);

  const differenceCents = lowFee.finalTotalCents - highFee.finalTotalCents;

  const handleAnswer = (userSaysLowFeeIsBetter: boolean): void => {
    setAnswered(true);
    const correct = userSaysLowFeeIsBetter === differenceCents > 0;
    setAnswerWasCorrect(correct);
    if (correct) onComplete(true);
  };

  const xLabels = lowFee.yearByYear.map((row) => `Ano ${row.year}`);

  return (
    <div className="fees-impact-activity">
      <p className="fees-impact-activity__scenario">{config.scenarioLabel}</p>

      <dl className="fees-impact-activity__facts">
        <div>
          <dt>Capital inicial</dt>
          <dd>{formatCents(config.capitalCents)}</dd>
        </div>
        <div>
          <dt>Taxa de retorno bruta anual</dt>
          <dd>{formatPercent(config.grossAnnualReturnPercent)}</dd>
        </div>
        <div>
          <dt>Prazo</dt>
          <dd>
            {config.years} ano{config.years === 1 ? "" : "s"}
          </dd>
        </div>
        <div>
          <dt>Comissão baixa</dt>
          <dd>{formatPercent(config.lowFeePercent)} ao ano</dd>
        </div>
        <div>
          <dt>Comissão alta</dt>
          <dd>{formatPercent(config.highFeePercent)} ao ano</dd>
        </div>
      </dl>

      <LineChart
        title={`Efeito da comissão no valor final ao longo de ${config.years} anos`}
        xLabels={xLabels}
        series={[
          {
            id: "comissao-alta",
            label: `Comissão de ${formatPercent(config.highFeePercent)}`,
            colorVar: "--color-secondary",
            dashArray: "6 4",
            markerShape: "square",
            points: highFee.yearByYear.map((row) => ({
              x: `Ano ${row.year}`,
              y: row.totalCents,
              displayValue: formatCents(row.totalCents),
            })),
          },
          {
            id: "comissao-baixa",
            label: `Comissão de ${formatPercent(config.lowFeePercent)}`,
            colorVar: "--color-primary",
            markerShape: "circle",
            points: lowFee.yearByYear.map((row) => ({
              x: `Ano ${row.year}`,
              y: row.totalCents,
              displayValue: formatCents(row.totalCents),
            })),
          },
        ]}
      />

      <p className="fees-impact-activity__total">
        No fim de {config.years} anos: {formatCents(highFee.finalTotalCents)} com a comissão mais alta vs.{" "}
        <strong>{formatCents(lowFee.finalTotalCents)}</strong> com a comissão mais baixa — uma diferença de{" "}
        {formatCents(Math.abs(differenceCents))}, só por causa da comissão.
      </p>

      {!completed && (
        <div className="fees-impact-activity__question">
          <p>Qual das duas comissões deixa mais dinheiro na conta ao fim do prazo?</p>
          <div className="fees-impact-activity__answer-buttons">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(true)}>
              A comissão mais baixa
            </button>
            <button type="button" className="btn btn--outline btn--sm" onClick={() => handleAnswer(false)}>
              A comissão mais alta
            </button>
          </div>
        </div>
      )}

      {answered && (
        <p
          aria-live="polite"
          className={`fees-impact-activity__feedback ${
            answerWasCorrect ? "fees-impact-activity__feedback--ok" : "fees-impact-activity__feedback--retry"
          }`}
        >
          {answerWasCorrect
            ? "Certo! Uma diferença de comissão pequena, mantida durante muitos anos, pode significar uma diferença grande no valor final — vale sempre a pena verificar as comissões antes de investir."
            : "Ainda não é isso — compara os dois valores finais e tenta outra vez."}
        </p>
      )}

      <p className="fees-impact-activity__note">
        Nota: cenário fictício e ilustrativo, com uma taxa de retorno constante só para explicar o conceito. Não é
        uma recomendação de investimento.
      </p>
    </div>
  );
}
