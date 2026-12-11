import { useState } from "react";
import type { LiquidityLevel, RiskClassifyActivityConfig, RiskLevel } from "../../types";
import "../../styles/Estilo-atividades/RiskClassifyActivity.css";

type RiskClassifyActivityProps = {
  config: RiskClassifyActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

const RISK_OPTIONS: { id: RiskLevel; label: string }[] = [
  { id: "baixo", label: "Risco baixo" },
  { id: "medio", label: "Risco médio" },
  { id: "alto", label: "Risco alto" },
];

const LIQUIDITY_OPTIONS: { id: LiquidityLevel; label: string }[] = [
  { id: "alta", label: "Liquidez alta" },
  { id: "media", label: "Liquidez média" },
  { id: "baixa", label: "Liquidez baixa" },
];

/**
 * Classifica produtos financeiros fictícios em duas dimensões ao mesmo
 * tempo (risco e liquidez) — por isso não reaproveita `classify`, que só
 * suporta uma categoria por item. Fica concluída quando todos os produtos
 * tiverem as duas classificações corretas.
 */
export function RiskClassifyActivity({ config, completed, onComplete }: RiskClassifyActivityProps) {
  const [riskAnswers, setRiskAnswers] = useState<Record<string, RiskLevel>>({});
  const [liquidityAnswers, setLiquidityAnswers] = useState<Record<string, LiquidityLevel>>({});

  const checkAllCorrect = (risks: Record<string, RiskLevel>, liquidities: Record<string, LiquidityLevel>): boolean =>
    config.products.every(
      (product) => risks[product.id] === product.correctRisk && liquidities[product.id] === product.correctLiquidity,
    );

  const handleChooseRisk = (productId: string, risk: RiskLevel): void => {
    if (completed) return;
    const next = { ...riskAnswers, [productId]: risk };
    setRiskAnswers(next);
    if (checkAllCorrect(next, liquidityAnswers)) onComplete(true);
  };

  const handleChooseLiquidity = (productId: string, liquidity: LiquidityLevel): void => {
    if (completed) return;
    const next = { ...liquidityAnswers, [productId]: liquidity };
    setLiquidityAnswers(next);
    if (checkAllCorrect(riskAnswers, next)) onComplete(true);
  };

  const getItemState = (productId: string): "pending" | "correct" | "incorrect" => {
    const product = config.products.find((candidate) => candidate.id === productId);
    if (product === undefined) return "pending";
    const risk = riskAnswers[productId];
    const liquidity = liquidityAnswers[productId];
    if (risk === undefined || liquidity === undefined) return "pending";
    return risk === product.correctRisk && liquidity === product.correctLiquidity ? "correct" : "incorrect";
  };

  return (
    <div className="risk-classify-activity">
      <ul className="risk-classify-activity__list">
        {config.products.map((product) => {
          const state = getItemState(product.id);
          return (
            <li key={product.id} className={`risk-classify-activity__item risk-classify-activity__item--${state}`}>
              <span className="risk-classify-activity__label">{product.label}</span>

              <div
                className="risk-classify-activity__choices"
                role="group"
                aria-label={`Nível de risco de: ${product.label}`}
              >
                <span className="risk-classify-activity__group-label">Risco:</span>
                {RISK_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`btn btn--sm ${riskAnswers[product.id] === option.id ? "btn--primary" : "btn--outline"}`}
                    onClick={() => handleChooseRisk(product.id, option.id)}
                    disabled={completed}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <div
                className="risk-classify-activity__choices"
                role="group"
                aria-label={`Nível de liquidez de: ${product.label}`}
              >
                <span className="risk-classify-activity__group-label">Liquidez:</span>
                {LIQUIDITY_OPTIONS.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    className={`btn btn--sm ${
                      liquidityAnswers[product.id] === option.id ? "btn--primary" : "btn--outline"
                    }`}
                    onClick={() => handleChooseLiquidity(product.id, option.id)}
                    disabled={completed}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <span aria-live="polite" className="risk-classify-activity__feedback">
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
