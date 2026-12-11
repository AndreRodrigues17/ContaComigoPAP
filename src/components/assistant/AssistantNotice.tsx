/**
 * Aviso fixo do Assistente (Fase 11): âmbito e limites, sempre visível
 * no topo da página — o assistente não é aconselhamento financeiro nem
 * IA generativa.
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
        Este assistente responde apenas a perguntas frequentes sobre o conteúdo do ContaComigo. Não é
        aconselhamento financeiro e não usa IA generativa — todas as respostas foram escritas para o projeto.
      </p>
    </aside>
  );
}
