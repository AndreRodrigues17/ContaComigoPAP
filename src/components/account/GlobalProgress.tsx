import type { GlobalProgressSummary } from "../../types";
import { ProgressBar } from "../ProgressBar";
import "../../styles/Estilo-conta/GlobalProgress.css";

type GlobalProgressProps = {
  summary: GlobalProgressSummary;
};

/**
 * Progresso global da plataforma (Fase 8): X de N módulos (N calculado a
 * partir dos percursos reais, nunca escrito à mão) + percentagem.
 */
export function GlobalProgress({ summary }: GlobalProgressProps) {
  return (
    <div className="global-progress">
      <ProgressBar
        value={summary.completedModules}
        max={summary.totalModules}
        label="Progresso global na plataforma"
        displayText={`${summary.completedModules} de ${summary.totalModules} módulos concluídos (${summary.percentage}%)`}
      />
    </div>
  );
}
