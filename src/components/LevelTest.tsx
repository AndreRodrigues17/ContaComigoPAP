import { useEffect, useRef, useState } from "react";
import type { SyntheticEvent } from "react";
import type { Question } from "../types";
import "../styles/Estilo-teste-nivel/LevelTest.css";

/** Percentagem de respostas certas para passar no teste. */
export const PASS_PERCENT = 70;

type LevelTestProps = {
  questions: Question[];
  /** O teste já foi passado antes: as novas tentativas são só para praticar. */
  alreadyPassed: boolean;
  /** Regista uma resposta (só é chamado quando o teste ainda não foi passado). */
  onAnswer: (questionId: string, correct: boolean) => void;
  /** Chamado quando se passa no teste pela primeira vez. */
  onPass: () => void;
};

type Result = { correct: number; total: number; percent: number; passed: boolean; practice: boolean };

/**
 * Teste de fim de nível. Mostra todas as perguntas sem dizer o que está certo;
 * só depois de carregar em "Entregar teste" aparece a nota e a correção.
 * As contas usam números inteiros: certas * 100 >= total * 70. A percentagem
 * mostrada é arredondada para baixo, para nunca contradizer o resultado.
 */
export function LevelTest({ questions, alreadyPassed, onAnswer, onPass }: LevelTestProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [missing, setMissing] = useState(0);
  const [showPassedNotice, setShowPassedNotice] = useState(alreadyPassed);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const focusFormRef = useRef(false);

  // Depois de entregar, o foco vai para o resultado.
  useEffect(() => {
    if (result !== null) resultRef.current?.focus();
  }, [result]);

  // Depois de limpar as respostas, o foco vai para a primeira pergunta.
  useEffect(() => {
    if (result === null && !showPassedNotice && focusFormRef.current) {
      focusFormRef.current = false;
      formRef.current?.querySelector<HTMLInputElement>("input[type=radio]")?.focus();
    }
  }, [result, showPassedNotice]);

  const handleSelect = (questionId: string, optionId: string): void => {
    setAnswers((current) => ({ ...current, [questionId]: optionId }));
    setMissing(0);
  };

  const handleSubmit = (event: SyntheticEvent): void => {
    event.preventDefault();
    const unanswered = questions.filter((question) => answers[question.id] === undefined);
    if (unanswered.length > 0) {
      setMissing(unanswered.length);
      formRef.current
        ?.querySelector<HTMLInputElement>(`[data-question-id="${unanswered[0].id}"] input[type=radio]`)
        ?.focus();
      return;
    }

    const correct = questions.filter((question) => answers[question.id] === question.correctOptionId).length;
    const total = questions.length;
    const passed = correct * 100 >= total * PASS_PERCENT;
    // Depois de passar, repetir é só treino: não se regista nada.
    if (!alreadyPassed) {
      for (const question of questions) {
        onAnswer(question.id, answers[question.id] === question.correctOptionId);
      }
      if (passed) onPass();
    }
    setMissing(0);
    setResult({ correct, total, percent: Math.floor((correct * 100) / total), passed, practice: alreadyPassed });
  };

  const handleRetry = (): void => {
    setAnswers({});
    setResult(null);
    setShowPassedNotice(false);
    focusFormRef.current = true;
  };

  if (showPassedNotice) {
    return (
      <div className="level-test level-test--passed">
        <p className="level-test__notice">Já passaste neste teste. Podes fazê-lo outra vez só para praticar.</p>
        <button type="button" className="btn btn--outline" onClick={handleRetry}>
          Fazer outra vez
        </button>
      </div>
    );
  }

  const submitted = result !== null;

  return (
    <div className="level-test">
      {result !== null && (
        <div
          className={`level-test__result ${result.passed ? "level-test__result--passed" : "level-test__result--failed"}`}
          ref={resultRef}
          tabIndex={-1}
        >
          <h2 className="level-test__result-title">Resultado</h2>
          <p className="level-test__score">
            Acertaste em {result.correct} de {result.total} ({result.percent}%)
          </p>
          <p>
            {result.passed
              ? "Passaste no teste."
              : `Precisas de ${PASS_PERCENT}% para passar. Vê a correção em baixo e tenta outra vez.`}
          </p>
          {result.practice && <p>Esta tentativa foi só para praticar e não muda o teu progresso.</p>}
          <button type="button" className="btn btn--outline" onClick={handleRetry}>
            {result.passed ? "Fazer outra vez" : "Tentar outra vez"}
          </button>
        </div>
      )}

      <form className="level-test__form" ref={formRef} onSubmit={handleSubmit} noValidate>
        {questions.map((question, index) => {
          const selected = answers[question.id];
          const isRight = selected === question.correctOptionId;
          return (
            <fieldset className="level-test__question" key={question.id} data-question-id={question.id}>
              <legend className="level-test__prompt">
                {index + 1}. {question.prompt}
              </legend>
              <div className="level-test__options">
                {question.options.map((option) => {
                  const isSelected = selected === option.id;
                  const state = !submitted
                    ? ""
                    : option.id === question.correctOptionId
                      ? " level-test__option--correct"
                      : isSelected
                        ? " level-test__option--wrong"
                        : "";
                  return (
                    <label className={`level-test__option${state}`} key={option.id}>
                      <input
                        type="radio"
                        name={question.id}
                        value={option.id}
                        checked={isSelected}
                        disabled={submitted}
                        onChange={() => handleSelect(question.id, option.id)}
                      />
                      <span>{option.label}</span>
                      {submitted && option.id === question.correctOptionId && (
                        <span className="level-test__option-tag">Resposta certa</span>
                      )}
                      {submitted && isSelected && option.id !== question.correctOptionId && (
                        <span className="level-test__option-tag">A tua resposta</span>
                      )}
                    </label>
                  );
                })}
              </div>
              {submitted && (
                <p className={`level-test__feedback ${isRight ? "level-test__feedback--right" : "level-test__feedback--wrong"}`}>
                  <strong>{isRight ? "Certo. " : "Errado. "}</strong>
                  {question.explanation}
                </p>
              )}
            </fieldset>
          );
        })}

        {!submitted && (
          <div className="level-test__submit">
            {missing > 0 && (
              <p className="level-test__missing" role="alert">
                {missing === 1 ? "Falta responder a 1 pergunta." : `Faltam ${missing} perguntas por responder.`}
              </p>
            )}
            <button type="submit" className="btn btn--primary btn--lg">
              Entregar teste
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
