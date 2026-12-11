import "../../styles/Estilo-avisos-ferramentas/DisclaimerNote.css";

type DisclaimerNoteProps = {
  /** Texto extra opcional, mostrado a seguir à nota-padrão (ex.: reforço para o simulador de Investimento). */
  extraText?: string;
};

/**
 * Nota de aviso comum a todos os simuladores: deixa claro que é uma
 * simulação ilustrativa, sem constituir aconselhamento financeiro.
 * Nunca depende só da cor — usa também um ícone textual e negrito.
 */
export function DisclaimerNote({ extraText }: DisclaimerNoteProps) {
  return (
    <p className="disclaimer-note" role="note">
      <strong>
        <span aria-hidden="true">ℹ </span>Simulação ilustrativa. Não constitui aconselhamento financeiro.
      </strong>
      {extraText !== undefined && ` ${extraText}`}
    </p>
  );
}
