import { formatDenomination } from "../../utils/money";
import "../../styles/Estilo-campos-dinheiro/CoinChip.css";

type CoinChipProps = {
  cents: number;
  onClick?: () => void;
  disabled?: boolean;
};

/**
 * Representação simples (CSS + SVG) de uma moeda ou nota de euro.
 * Moedas (< 1 €) são círculos; notas (>= 5 €) são retângulos.
 * Cada uma tem a cor do dinheiro verdadeiro (`data-cents`), mas não
 * reproduz o desenho: é apenas uma indicação de valor.
 */
export function CoinChip({ cents, onClick, disabled }: CoinChipProps) {
  const isNote = cents >= 500;
  const label = formatDenomination(cents);

  return (
    <button
      type="button"
      data-cents={cents}
      className={`coin-chip ${isNote ? "coin-chip--note" : "coin-chip--coin"}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={isNote ? `Nota de ${label}` : `Moeda de ${label}`}
    >
      {label}
    </button>
  );
}
