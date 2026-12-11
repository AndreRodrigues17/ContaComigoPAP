import { useState } from "react";
import type { RetirementSimActivityConfig } from "../../types";
import { calculateCompoundInterest, calculateRealValue } from "../../utils/financialMath";
import { formatCents, formatPercent, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import { LineChart } from "../LineChart";
import "../../styles/Estilo-atividades/RetirementSimActivity.css";

type RetirementSimActivityProps = {
  config: RetirementSimActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Simulador de poupança para a reforma: idade atual, idade de reforma,
 * entrada mensal e taxa de retorno hipotética, com inflação opcional para
 * mostrar o valor final em termos nominais e reais (poder de compra de
 * hoje). Não é uma extensão de `compound-interest` porque a moldura da
 * atividade (idades, valor nominal vs. real, sem comparação simples vs.
 * composto) é suficientemente diferente para não caber no mesmo componente
 * sem o tornar confuso.
 */
export function RetirementSimActivity({ config, completed, onComplete }: RetirementSimActivityProps) {
  const [guessInput, setGuessInput] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const years = config.retirementAge - config.currentAge;
  const invalidAges = years <= 0;

  if (invalidAges) {
    return (
      <div className="retirement-sim-activity">
        <p className="retirement-sim-activity__error" role="alert">
          A idade de reforma tem de ser superior à idade atual para poder simular a poupança.
        </p>
      </div>
    );
  }

  const { yearByYear, finalTotalCents, totalContributedCents, totalInterestCents } = calculateCompoundInterest(
    0,
    config.annualReturnRatePercent,
    years,
    config.monthlyContributionCents,
  );

  const inflationPercent = config.annualInflationPercent ?? 0;
  const realFinalCents = calculateRealValue(finalTotalCents, inflationPercent, years);

  const handleCalculate = (): void => {
    const parsedCents = parseEurosToCents(guessInput);
    if (parsedCents === null) {
      setError("Escreve um valor maior ou igual a zero, por exemplo 50000 ou 50000,00.");
      return;
    }
    setError(undefined);
    setRevealed(true);

    // Tolerância de 1 % do valor final para não penalizar pequenos desvios da estimativa.
    const toleranceCents = Math.max(100, Math.round(finalTotalCents * 0.01));
    const isCorrect = Math.abs(parsedCents - finalTotalCents) <= toleranceCents;
    setWasCorrect(isCorrect);
    if (isCorrect) onComplete(true);
  };

  const handleTryAgain = (): void => {
    setRevealed(false);
    setWasCorrect(false);
  };

  const xLabels = yearByYear.map((row) => `Ano ${row.year}`);

  return (
    <div className="retirement-sim-activity">
      <p className="retirement-sim-activity__scenario">{config.scenarioLabel}</p>

      <dl className="retirement-sim-activity__facts">
        <div>
          <dt>Idade atual</dt>
          <dd>{config.currentAge} anos</dd>
        </div>
        <div>
          <dt>Idade de reforma</dt>
          <dd>{config.retirementAge} anos</dd>
        </div>
        <div>
          <dt>Tempo até à reforma</dt>
          <dd>{years} anos</dd>
        </div>
        <div>
          <dt>Entrada mensal</dt>
          <dd>{formatCents(config.monthlyContributionCents)}</dd>
        </div>
        <div>
          <dt>Taxa de retorno anual hipotética</dt>
          <dd>{formatPercent(config.annualReturnRatePercent)}</dd>
        </div>
        {inflationPercent > 0 && (
          <div>
            <dt>Inflação anual considerada</dt>
            <dd>{formatPercent(inflationPercent)}</dd>
          </div>
        )}
      </dl>

      {!completed && !revealed && (
        <div className="retirement-sim-activity__guess">
          <EuroInput
            id="valor-final-reforma"
            label="Quanto achas que terás acumulado, em valor nominal, quando chegares à reforma?"
            value={guessInput}
            onChange={(value) => {
              setGuessInput(value);
              setError(undefined);
            }}
            placeholder="0,00"
            errorMessage={error}
          />
          <button type="button" className="btn btn--primary" onClick={handleCalculate}>
            Calcular
          </button>
        </div>
      )}

      {(revealed || completed) && (
        <div className="retirement-sim-activity__reveal" aria-live="polite">
          <p
            className={`retirement-sim-activity__feedback ${
              wasCorrect || completed
                ? "retirement-sim-activity__feedback--ok"
                : "retirement-sim-activity__feedback--retry"
            }`}
          >
            {wasCorrect || completed
              ? `Muito perto! O valor acumulado ao fim de ${years} anos seria ${formatCents(finalTotalCents)} (valor nominal).`
              : "Ainda não é esse valor. Vê o gráfico e a tabela abaixo, e tenta de novo."}
          </p>

          <LineChart
            title={`Evolução da poupança para a reforma ao longo de ${years} anos`}
            xLabels={xLabels}
            series={[
              {
                id: "acumulado",
                label: "Valor acumulado (nominal)",
                colorVar: "--color-primary",
                markerShape: "circle",
                points: yearByYear.map((row) => ({
                  x: `Ano ${row.year}`,
                  y: row.totalCents,
                  displayValue: formatCents(row.totalCents),
                })),
              },
            ]}
          />

          <dl className="retirement-sim-activity__totals">
            <div>
              <dt>Total entregue ao longo dos anos</dt>
              <dd>{formatCents(totalContributedCents)}</dd>
            </div>
            <div>
              <dt>Total de juros ganhos</dt>
              <dd>{formatCents(totalInterestCents)}</dd>
            </div>
            <div>
              <dt>Valor final nominal</dt>
              <dd>{formatCents(finalTotalCents)}</dd>
            </div>
            {inflationPercent > 0 && (
              <div>
                <dt>Valor final real (poder de compra de hoje)</dt>
                <dd>{formatCents(realFinalCents)}</dd>
              </div>
            )}
          </dl>

          {inflationPercent > 0 && (
            <p className="retirement-sim-activity__inflation-note">
              O valor nominal é o número que vais ver na conta. O valor real desconta a inflação esperada, mostrando
              quanto esse dinheiro valeria hoje, em poder de compra — por isso é sempre menor do que o nominal.
            </p>
          )}

          {!completed && !wasCorrect && (
            <button type="button" className="btn btn--outline btn--sm" onClick={handleTryAgain}>
              Tentar outra vez
            </button>
          )}
        </div>
      )}

      <p className="retirement-sim-activity__note">
        Nota: esta é uma simulação com uma taxa de retorno hipotética e constante, só para ilustrar o efeito dos
        juros compostos ao longo de décadas. Rendimentos passados não garantem resultados futuros, e isto não é uma
        recomendação de investimento.
      </p>
    </div>
  );
}
