import { formatCents } from "../utils/money";
import "../styles/Estilo-barras-progresso/DistributionBar.css";

type DistributionSegment = {
  id: string;
  label: string;
  cents: number;
  colorVar: string;
};

type DistributionBarProps = {
  segments: DistributionSegment[];
  totalCents: number;
};

/**
 * Barra de distribuição de um valor por categorias (ex.: orçamento).
 * Tem uma alternativa textual completa (a legenda), para não depender
 * só da representação visual nem só da cor.
 */
export function DistributionBar({ segments, totalCents }: DistributionBarProps) {
  const safeTotal = totalCents > 0 ? totalCents : 1;

  return (
    <div className="distribution-bar">
      <div
        className="distribution-bar__track"
        role="img"
        aria-label={`Distribuição: ${segments
          .map((segment) => `${segment.label} ${formatCents(segment.cents)} de ${formatCents(totalCents)}`)
          .join(", ")}`}
      >
        {segments.map((segment) => (
          <span
            key={segment.id}
            className="distribution-bar__segment"
            style={{
              width: `${(segment.cents / safeTotal) * 100}%`,
              backgroundColor: `var(${segment.colorVar})`,
            }}
          />
        ))}
      </div>
      <ul className="distribution-bar__legend">
        {segments.map((segment) => (
          <li key={segment.id} className="distribution-bar__legend-item">
            <span
              className="distribution-bar__legend-dot"
              style={{ backgroundColor: `var(${segment.colorVar})` }}
              aria-hidden="true"
            />
            <span>{segment.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
