/**
 * Aviso fixo do Assistente (Fase 11): âmbito e limites, sempre visível
 * no topo da página — o assistente só usa textos do site, pode
 * perceber mal a pergunta e não dá aconselhamento financeiro.
 */
import "../../styles/Estilo-assistente/Aviso.css";

export function AssistantNotice() {
  return (
    <aside className="aviso" role="note" aria-label="Âmbito do assistente">
      <svg
        className="aviso__icone"
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p className="aviso__texto">
        As respostas são textos escritos para o ContaComigo. O assistente pode perceber mal a pergunta: se isso
        acontecer, pergunta de outra maneira. Explica, mas não dá conselhos financeiros.
      </p>
    </aside>
  );
}
