import type { ReactNode } from "react";
import { DisclaimerNote } from "./DisclaimerNote";
import "../../styles/Estilo-paginas/ToolLayout.css";
import "../../styles/Estilo-paginas/ToolShared.css";

type ToolLayoutProps = {
  /** Formulário de inputs do simulador (coluna esquerda em desktop). */
  formSection: ReactNode;
  /** Resultados, gráfico/tabela (coluna direita em desktop). */
  resultsSection: ReactNode;
  /** Secção "Como se calcula" (fórmula + exemplo), mostrada por baixo das duas colunas. */
  formulaSection?: ReactNode;
  /** Texto extra a acrescentar à nota de aviso padrão (ex.: reforço no simulador de Investimento). */
  disclaimerExtraText?: string;
  onReset: () => void;
};

/**
 * Estrutura comum a todas as páginas de simulador: duas colunas em
 * desktop (inputs à esquerda, resultados à direita) e uma coluna só em
 * mobile, seguida da secção "Como se calcula", da nota de aviso e do
 * botão "Repor valores". Partilhada pelos 7 simuladores para não repetir
 * o mesmo esqueleto em cada um.
 */
export function ToolLayout({ formSection, resultsSection, formulaSection, disclaimerExtraText, onReset }: ToolLayoutProps) {
  return (
    <div className="tool-layout">
      <div className="tool-layout__columns">
        <div className="tool-layout__form">{formSection}</div>
        <div className="tool-layout__results">{resultsSection}</div>
      </div>

      {formulaSection}

      <DisclaimerNote extraText={disclaimerExtraText} />

      <div className="tool-layout__actions">
        <button type="button" className="btn btn--outline" onClick={onReset}>
          Repor valores
        </button>
      </div>
    </div>
  );
}
