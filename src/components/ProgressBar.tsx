import "../styles/Estilo-barras-progresso/ProgressBar.css";

type ProgressBarProps = {
  value: number;
  max: number;
  /** Rótulo acessível da barra (ex.: "Progresso do percurso"). */
  label: string;
  /** Texto visível junto à barra (ex.: "2 de 6 módulos concluídos"). */
  displayText?: string;
};

/**
 * Barra de progresso acessível, reutilizável em percursos e módulos.
 */
export function ProgressBar({ value, max, label, displayText }: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const percentage = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  return (
    <div className="progress-bar">
      {displayText !== undefined && (
        <p className="progress-bar__text">{displayText}</p>
      )}
      <div
        className="progress-bar__track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <span
          className="progress-bar__fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
