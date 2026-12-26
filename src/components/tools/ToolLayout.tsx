import { useEffect, useRef, useState, type ReactNode } from "react";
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
  /**
   * Resultado principal, repetido numa barra fixa no fundo do ecrã em
   * telemóvel e tablet enquanto os resultados ainda estão mais abaixo.
   * Sem valor (ex.: há um erro nos campos) a barra não aparece.
   */
  stickyResult?: { label: string; value: string };
  onReset: () => void;
};

/**
 * Indica se os resultados estão abaixo da parte visível do ecrã: só nesse
 * caso faz sentido mostrar a barra fixa. Quando os resultados aparecem, ou
 * quando já se passou por eles, a barra esconde-se.
 */
function useResultsBelowViewport(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [below, setBelow] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || element === null || typeof IntersectionObserver === "undefined") {
      setBelow(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry === undefined) return;
        setBelow(!entry.isIntersecting && entry.boundingClientRect.top > 0);
      },
      // Conta como "visto" quando o topo dos resultados entra uns 6rem acima
      // do fundo, para a barra não esconder o próprio resultado.
      { rootMargin: "0px 0px -96px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, below };
}

/**
 * Estrutura comum a todas as páginas de simulador: duas colunas em
 * desktop (inputs à esquerda, resultados à direita) e uma coluna só em
 * mobile, seguida da secção "Como se calcula" e da nota de aviso. O botão
 * "Repor valores" fica no fim dos campos, perto de onde se mexe.
 * Partilhada pelos 7 simuladores para não repetir o mesmo esqueleto em cada um.
 */
export function ToolLayout({
  formSection,
  resultsSection,
  formulaSection,
  disclaimerExtraText,
  stickyResult,
  onReset,
}: ToolLayoutProps) {
  const { ref: resultsRef, below } = useResultsBelowViewport(stickyResult !== undefined);
  const showSticky = stickyResult !== undefined && below;

  return (
    <div className="tool-layout">
      <div className="tool-layout__columns">
        <div className="tool-layout__form">
          {formSection}
          <div className="tool-layout__reset">
            <button type="button" className="btn btn--outline btn--sm" onClick={onReset}>
              Repor valores
            </button>
          </div>
        </div>
        <div className="tool-layout__results" ref={resultsRef}>
          {resultsSection}
        </div>
      </div>

      {formulaSection}

      <DisclaimerNote extraText={disclaimerExtraText} />

      {stickyResult !== undefined && (
        // O resumo dos resultados já é anunciado a leitores de ecrã
        // (aria-live); a barra é só uma ajuda visual, por isso fica escondida.
        <div className={`tool-sticky-result ${showSticky ? "tool-sticky-result--visible" : ""}`} aria-hidden="true">
          <span className="tool-sticky-result__label">{stickyResult.label}</span>
          <span className="tool-sticky-result__value">{stickyResult.value}</span>
        </div>
      )}
    </div>
  );
}
