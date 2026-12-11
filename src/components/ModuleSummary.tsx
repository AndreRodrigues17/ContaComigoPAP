import "../styles/Estilo-fim-modulo/ModuleSummary.css";

type ModuleSummaryProps = {
  summary: string[];
};

/**
 * Lista de pontos-chave mostrada perto do fim do módulo.
 */
export function ModuleSummary({ summary }: ModuleSummaryProps) {
  return (
    <ul className="module-summary">
      {summary.map((point, index) => (
        <li className="module-summary__item" key={index}>
          <span className="module-summary__icon" aria-hidden="true">
            ✓
          </span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}
