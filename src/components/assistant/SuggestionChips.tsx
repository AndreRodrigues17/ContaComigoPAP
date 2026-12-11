/**
 * Pastilhas de sugestão do Assistente (Fase 11): perguntas clicáveis
 * (populares, do percurso preferido, ou relacionadas com a última
 * resposta). Ao clicar, a pergunta é enviada tal como se o utilizador
 * a tivesse escrito.
 */
import "../../styles/Estilo-assistente/Conversa.css";

export type AssistantSuggestion = { id: string; question: string };

type SuggestionChipsProps = {
  suggestions: AssistantSuggestion[];
  onPick: (question: string) => void;
  /** Título curto do grupo (ex.: "Perguntas para começar"). */
  label?: string;
};

export function SuggestionChips({ suggestions, onPick, label }: SuggestionChipsProps) {
  if (suggestions.length === 0) return null;
  return (
    <div className="chips">
      {label && <p className="chips__titulo">{label}</p>}
      <div className="chips__lista">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.id}
            type="button"
            className="chips__chip"
            onClick={() => onPick(suggestion.question)}
          >
            {suggestion.question}
          </button>
        ))}
      </div>
    </div>
  );
}
