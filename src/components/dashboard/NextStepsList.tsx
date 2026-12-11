import { Link } from "react-router-dom";
import type { NextStep } from "../../types";
import "../../styles/Estilo-dashboard/NextStepsList.css";

type NextStepsListProps = {
  steps: NextStep[];
  /** Verdadeiro quando tudo está concluído: mostra parabéns, sem tarefas. */
  allDone: boolean;
};

/**
 * "Próximos passos" do Dashboard (Fase 10): até 3 sugestões geradas por
 * regras simples, com rotas corretas. Quando está tudo concluído mostra
 * apenas uma mensagem de parabéns, sem novas tarefas.
 */
export function NextStepsList({ steps, allDone }: NextStepsListProps) {
  if (allDone) {
    return (
      <div className="next-steps next-steps--done" role="status">
        <p className="next-steps__congrats">
          🎉 Parabéns! Já concluíste todos os módulos da plataforma. Podes rever as tuas medalhas ou voltar a
          experimentar os simuladores sempre que quiseres.
        </p>
        <div className="next-steps__done-links">
          <Link to="/conquistas" className="next-steps__link">
            Ver conquistas →
          </Link>
          <Link to="/ferramentas" className="next-steps__link">
            Ir às ferramentas →
          </Link>
        </div>
      </div>
    );
  }

  if (steps.length === 0) return null;

  return (
    <ol className="next-steps">
      {steps.map((step) => (
        <li key={step.id} className="next-steps__item">
          <Link to={step.to} className="next-steps__step">
            <span className="next-steps__arrow" aria-hidden="true">
              →
            </span>
            {step.text}
          </Link>
        </li>
      ))}
    </ol>
  );
}
