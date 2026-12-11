import { ProgressBar } from "../ProgressBar";
import "../../styles/Estilo-dashboard/StatCard.css";

type StatCardProps = {
  /** Valor atual do indicador. */
  value: number;
  /** Valor máximo (total calculado dos dados). */
  total: number;
  /** Etiqueta curta (ex.: "módulos concluídos"). */
  label: string;
  /** Texto acessível completo (ex.: "12 de 30 módulos concluídos"). */
  ariaLabel: string;
};

/**
 * Indicador rápido do Dashboard (Fase 10): valor, rótulo e mini barra de
 * progresso. O texto acessível descreve sempre o valor por extenso.
 */
export function StatCard({ value, total, label, ariaLabel }: StatCardProps) {
  const safeTotal = total > 0 ? total : 0;
  return (
    <article className="stat-card" aria-label={ariaLabel}>
      <p className="stat-card__value">
        <strong>{value}</strong>
        <span className="stat-card__total"> de {safeTotal}</span>
      </p>
      <p className="stat-card__label">{label}</p>
      <ProgressBar value={value} max={safeTotal} label={ariaLabel} />
    </article>
  );
}
