import { useState } from "react";
import type { InstallmentsActivityConfig } from "../../types";
import { calculateInstallmentsTotal } from "../../utils/financialMath";
import { formatCents } from "../../utils/money";
import "../../styles/Estilo-atividades/InstallmentsActivity.css";

type InstallmentsActivityProps = {
  config: InstallmentsActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

type Choice = "cash" | "installments" | null;

/**
 * Compara pagar a pronto com pagar a prestações para o mesmo produto,
 * mostrando o custo total de cada opção e o custo extra do crédito.
 * A opção "correta" é sempre a mais barata no total (pagar a pronto,
 * neste tipo de comparação simples).
 */
export function InstallmentsActivity({ config, completed, onComplete }: InstallmentsActivityProps) {
  const [choice, setChoice] = useState<Choice>(null);

  const { totalCents: installmentsTotalCents, extraCostCents } = calculateInstallmentsTotal(
    config.installmentsCount,
    config.installmentAmountCents,
    config.cashPriceCents,
  );

  const cheaperChoice: Choice = config.cashPriceCents <= installmentsTotalCents ? "cash" : "installments";

  const handleChoose = (option: Choice): void => {
    if (completed) return;
    setChoice(option);
    if (option === cheaperChoice) onComplete(true);
  };

  return (
    <div className="installments-activity">
      <p className="installments-activity__product">
        Produto: <strong>{config.productLabel}</strong>
      </p>

      <div className="installments-activity__options">
        <button
          type="button"
          className={`installments-activity__option ${choice === "cash" ? "installments-activity__option--selected" : ""} ${
            choice !== null && cheaperChoice === "cash" ? "installments-activity__option--best" : ""
          }`}
          onClick={() => handleChoose("cash")}
          disabled={completed}
          aria-pressed={choice === "cash"}
        >
          <span className="installments-activity__option-label">Pagar já, a pronto</span>
          <span className="installments-activity__option-price">{formatCents(config.cashPriceCents)}</span>
          {choice !== null && cheaperChoice === "cash" && <span aria-hidden="true">✓ Mais barato</span>}
        </button>

        <button
          type="button"
          className={`installments-activity__option ${
            choice === "installments" ? "installments-activity__option--selected" : ""
          } ${choice !== null && cheaperChoice === "installments" ? "installments-activity__option--best" : ""}`}
          onClick={() => handleChoose("installments")}
          disabled={completed}
          aria-pressed={choice === "installments"}
        >
          <span className="installments-activity__option-label">
            {config.installmentsCount}× prestações de {formatCents(config.installmentAmountCents)}
          </span>
          <span className="installments-activity__option-price">{formatCents(installmentsTotalCents)}</span>
          {choice !== null && cheaperChoice === "installments" && <span aria-hidden="true">✓ Mais barato</span>}
        </button>
      </div>

      {choice !== null && (
        <p
          aria-live="polite"
          className={`installments-activity__feedback ${
            choice === cheaperChoice
              ? "installments-activity__feedback--ok"
              : "installments-activity__feedback--retry"
          }`}
        >
          {choice === cheaperChoice ? (
            <>
              Certo! Pagar a prestações custa mais {formatCents(extraCostCents)} no total do que pagar já — é o
              "juro" que se paga pelo crédito.
            </>
          ) : (
            <>Ainda não é a opção mais barata. Compara o preço total de cada opção e tenta outra vez.</>
          )}
        </p>
      )}
    </div>
  );
}
