import { useState } from "react";
import type { Question } from "../types";
import "../styles/Estilo-cartoes-perguntas/QuestionCard.css";

type QuestionCardProps = {
  question: Question;
  index: number;
  /** Já foi respondida corretamente numa tentativa anterior? */
  isCorrect: boolean;
  onAnswer: (correct: boolean) => void;
};

/**
 * Pergunta de escolha múltipla ou verdadeiro/falso.
 * Dá feedback imediato (certo/errado + explicação) e permite nova tentativa
 * em caso de erro. O feedback é anunciado a leitores de ecrã via aria-live.
 */
export function QuestionCard({ question, index, isCorrect, onAnswer }: QuestionCardProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    isCorrect ? question.correctOptionId : null,
  );
  const [hasAnswered, setHasAnswered] = useState(isCorrect);

  const isSelectedCorrect = selectedOptionId === question.correctOptionId;
  const showFeedback = hasAnswered && selectedOptionId !== null;

  const handleSelect = (optionId: string): void => {
    setSelectedOptionId(optionId);
    setHasAnswered(true);
    onAnswer(optionId === question.correctOptionId);
  };

  const handleTryAgain = (): void => {
    setSelectedOptionId(null);
    setHasAnswered(false);
  };

  const promptId = `${question.id}-prompt`;

  return (
    <div
      className={`question-card ${isCorrect ? "question-card--solved" : ""}`}
      role="group"
      aria-labelledby={promptId}
    >
      <p className="question-card__prompt" id={promptId}>
        {index}. {question.prompt}
      </p>

      <div className="question-card__options" role="radiogroup" aria-label={question.prompt}>
        {question.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const revealState = showFeedback && isSelected;
          return (
            <label
              key={option.id}
              className={`question-card__option ${
                revealState
                  ? isSelectedCorrect
                    ? "question-card__option--correct"
                    : "question-card__option--incorrect"
                  : ""
              }`}
            >
              <input
                type="radio"
                name={question.id}
                value={option.id}
                checked={isSelected}
                onChange={() => handleSelect(option.id)}
                disabled={isCorrect}
              />
              <span>{option.label}</span>
              {revealState && (
                <span className="question-card__option-icon" aria-hidden="true">
                  {isSelectedCorrect ? "✓" : "✕"}
                </span>
              )}
            </label>
          );
        })}
      </div>

      <div aria-live="polite" className="question-card__feedback-region">
        {showFeedback && (
          <p
            className={`question-card__feedback ${
              isSelectedCorrect
                ? "question-card__feedback--correct"
                : "question-card__feedback--incorrect"
            }`}
          >
            <strong>{isSelectedCorrect ? "Certo! " : "Ainda não é isso. "}</strong>
            {question.explanation}
          </p>
        )}
        {showFeedback && !isSelectedCorrect && (
          <button type="button" className="btn btn--outline btn--sm" onClick={handleTryAgain}>
            Tentar outra vez
          </button>
        )}
      </div>
    </div>
  );
}
