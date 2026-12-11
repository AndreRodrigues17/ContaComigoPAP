import { useState } from "react";
import type { CompareOffersActivityConfig } from "../../types";
import { applyDiscount, formatCents } from "../../utils/money";
import "../../styles/Estilo-atividades/CompareOffersActivity.css";

type CompareOffersActivityProps = {
  config: CompareOffersActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Compara duas (ou mais) ofertas do mesmo produto, incluindo descontos em
 * percentagem, e mostra o cálculo no feedback depois da escolha.
 */
export function CompareOffersActivity({ config, completed, onComplete }: CompareOffersActivityProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const finalPrices = Object.fromEntries(
    config.offers.map((offer) => [offer.id, applyDiscount(offer.originalPriceCents, offer.discountPercent)]),
  );

  const handleSelect = (offerId: string): void => {
    if (completed) return;
    setSelectedId(offerId);
    if (offerId === config.bestOfferId) onComplete(true);
  };

  return (
    <div className="compare-offers-activity">
      <p className="compare-offers-activity__product">
        Produto: <strong>{config.productLabel}</strong>
      </p>

      <div className="compare-offers-activity__offers">
        {config.offers.map((offer) => {
          const finalPrice = finalPrices[offer.id];
          const isSelected = selectedId === offer.id;
          const showResult = selectedId !== null;
          const isBest = offer.id === config.bestOfferId;
          return (
            <button
              key={offer.id}
              type="button"
              className={`compare-offers-activity__offer ${isSelected ? "compare-offers-activity__offer--selected" : ""} ${
                showResult && isBest ? "compare-offers-activity__offer--best" : ""
              }`}
              onClick={() => handleSelect(offer.id)}
              disabled={completed}
              aria-pressed={isSelected}
            >
              <span className="compare-offers-activity__offer-label">{offer.label}</span>
              {offer.discountPercent > 0 && (
                <span className="compare-offers-activity__discount">
                  {formatCents(offer.originalPriceCents)} com {offer.discountPercent}% de desconto
                </span>
              )}
              <span className="compare-offers-activity__final-price">{formatCents(finalPrice)}</span>
              {showResult && isBest && <span aria-hidden="true">✓ Melhor opção</span>}
            </button>
          );
        })}
      </div>

      {selectedId !== null && (
        <p
          aria-live="polite"
          className={`compare-offers-activity__feedback ${
            selectedId === config.bestOfferId
              ? "compare-offers-activity__feedback--ok"
              : "compare-offers-activity__feedback--retry"
          }`}
        >
          {selectedId === config.bestOfferId ? (
            <>Certo! É a opção mais barata: {formatCents(finalPrices[config.bestOfferId])}.</>
          ) : (
            <>
              Ainda não é a melhor opção. Calcula o preço final de cada oferta (preço menos o desconto) e escolhe o
              valor mais baixo.
            </>
          )}
        </p>
      )}
    </div>
  );
}
