import { useMemo, useState } from "react";
import type { MatchPairsActivityConfig } from "../../types";
import "../../styles/Estilo-atividades/MatchPairsActivity.css";

type MatchPairsActivityProps = {
  config: MatchPairsActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Associar termos a definições: o aluno escolhe um termo e depois a
 * definição correspondente (clique/toque, sem arrastar). Uma vez que o
 * par esteja certo, fica marcado como resolvido; se errado, mostra
 * feedback e permite tentar outra vez.
 */
export function MatchPairsActivity({ config, completed, onComplete }: MatchPairsActivityProps) {
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [solvedIds, setSolvedIds] = useState<string[]>([]);
  const [wrongAttempt, setWrongAttempt] = useState<{ termId: string; definitionId: string } | null>(null);

  // Baralha as definições uma única vez (ordem estável durante a atividade),
  // para não coincidirem visualmente com a ordem dos termos.
  const shuffledDefinitions = useMemo(() => {
    const withKey = config.pairs.map((pair, index) => ({ pair, key: (index * 7 + 3) % config.pairs.length }));
    return [...withKey].sort((a, b) => a.key - b.key).map((entry) => entry.pair);
  }, [config.pairs]);

  const handleSelectTerm = (termId: string): void => {
    if (completed || solvedIds.includes(termId)) return;
    setSelectedTermId(termId);
    setWrongAttempt(null);
  };

  const handleSelectDefinition = (definitionId: string): void => {
    if (completed || selectedTermId === null || solvedIds.includes(definitionId)) return;

    if (selectedTermId === definitionId) {
      const nextSolved = [...solvedIds, selectedTermId];
      setSolvedIds(nextSolved);
      setSelectedTermId(null);
      setWrongAttempt(null);
      if (nextSolved.length === config.pairs.length) onComplete(true);
    } else {
      setWrongAttempt({ termId: selectedTermId, definitionId });
      setSelectedTermId(null);
    }
  };

  const allSolved = solvedIds.length === config.pairs.length;

  return (
    <div className="match-pairs-activity">
      <div className="match-pairs-activity__columns">
        <div className="match-pairs-activity__column">
          <p className="match-pairs-activity__column-title" id="match-pairs-termos">
            Termos
          </p>
          <ul className="match-pairs-activity__list" aria-labelledby="match-pairs-termos">
            {config.pairs.map((pair) => {
              const isSolved = solvedIds.includes(pair.id);
              const isSelected = selectedTermId === pair.id;
              const isWrong = wrongAttempt?.termId === pair.id;
              return (
                <li key={pair.id}>
                  <button
                    type="button"
                    className={`match-pairs-activity__chip ${isSelected ? "match-pairs-activity__chip--selected" : ""} ${
                      isSolved ? "match-pairs-activity__chip--solved" : ""
                    } ${isWrong ? "match-pairs-activity__chip--wrong" : ""}`}
                    onClick={() => handleSelectTerm(pair.id)}
                    disabled={completed || isSolved}
                    aria-pressed={isSelected}
                  >
                    {pair.term}
                    {isSolved && <span aria-hidden="true"> ✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="match-pairs-activity__column">
          <p className="match-pairs-activity__column-title" id="match-pairs-definicoes">
            Definições
          </p>
          <ul className="match-pairs-activity__list" aria-labelledby="match-pairs-definicoes">
            {shuffledDefinitions.map((pair) => {
              const isSolved = solvedIds.includes(pair.id);
              const isWrong = wrongAttempt?.definitionId === pair.id;
              return (
                <li key={pair.id}>
                  <button
                    type="button"
                    className={`match-pairs-activity__chip ${isSolved ? "match-pairs-activity__chip--solved" : ""} ${
                      isWrong ? "match-pairs-activity__chip--wrong" : ""
                    }`}
                    onClick={() => handleSelectDefinition(pair.id)}
                    disabled={completed || isSolved || selectedTermId === null}
                  >
                    {pair.definition}
                    {isSolved && <span aria-hidden="true"> ✓</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <p aria-live="polite" className="match-pairs-activity__status">
        {allSolved
          ? "Muito bem! Associaste todos os termos às definições certas."
          : wrongAttempt !== null
            ? "Essa associação ainda não está certa. Escolhe outro termo e tenta outra vez."
            : selectedTermId !== null
              ? "Agora escolhe a definição que corresponde a esse termo."
              : `${solvedIds.length} de ${config.pairs.length} associações certas. Escolhe um termo para começar.`}
      </p>
    </div>
  );
}
