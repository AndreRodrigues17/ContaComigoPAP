import type { ReactNode } from "react";
import "../../styles/Estilo-resultados-ferramentas/ResultSummary.css";

export type ResultItem = {
  id: string;
  label: string;
  value: string;
  /** Destaca este resultado como o principal (maior, mais visível). */
  emphasis?: boolean;
  /** Tom do valor: "neutral" (padrão), "positive" (ex.: saldo positivo) ou "warning" (ex.: saldo negativo). */
  tone?: "neutral" | "positive" | "warning";
};

type ResultSummaryProps = {
  title: string;
  items: ResultItem[];
  /** Conteúdo extra livre (ex.: uma frase de contexto), mostrado por baixo dos valores. */
  children?: ReactNode;
};

/**
 * Grupo de resultados em destaque de um simulador: valores principais bem
 * legíveis, anunciados a leitores de ecrã quando mudam (`aria-live`).
 * Os estados "positive"/"warning" nunca dependem só da cor — têm sempre o
 * rótulo e o valor como texto, e um ícone textual simples para reforçar.
 */
export function ResultSummary({ title, items, children }: ResultSummaryProps) {
  return (
    <div className="result-summary" aria-live="polite">
      <h3 className="result-summary__title">{title}</h3>
      <dl className="result-summary__grid">
        {items.map((item) => (
          <div
            key={item.id}
            className={`result-summary__item ${item.emphasis === true ? "result-summary__item--emphasis" : ""} ${
              item.tone !== undefined && item.tone !== "neutral" ? `result-summary__item--${item.tone}` : ""
            }`}
          >
            <dt className="result-summary__label">{item.label}</dt>
            <dd className="result-summary__value">
              {item.tone === "warning" && <span aria-hidden="true">⚠ </span>}
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
