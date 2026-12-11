import { Link } from "react-router-dom";
import "../styles/Estilo-navegacao-modulo/ModuleNavigation.css";

type ModuleNavigationProps = {
  courseHref: string;
  /** Título do percurso atual (ex.: "3.º Ciclo"), usado na mensagem de fim de percurso. */
  courseTitle: string;
  /** Módulo seguinte: omitido quando este é o último módulo do percurso. */
  nextModule?: { href: string; title: string };
};

/**
 * Navegação de fim de módulo: volta ao percurso ou avança para o seguinte.
 * No último módulo, mostra a mensagem de fim de percurso em vez do "próximo".
 */
export function ModuleNavigation({ courseHref, courseTitle, nextModule }: ModuleNavigationProps) {
  if (nextModule) {
    return (
      <div className="module-navigation">
        <p className="module-navigation__text">Pronto para continuar?</p>
        <div className="module-navigation__actions">
          <Link to={courseHref} className="btn btn--outline">
            Voltar ao percurso
          </Link>
          <Link to={nextModule.href} className="btn btn--primary">
            Módulo seguinte: {nextModule.title}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="module-navigation module-navigation--final">
      <p className="module-navigation__title">🎉 Completaste o percurso do {courseTitle}!</p>
      <p className="module-navigation__text">
        Parabéns por chegares até aqui. Já sabes o essencial para começar a cuidar bem do teu dinheiro.
      </p>
      <div className="module-navigation__actions">
        <Link to={courseHref} className="btn btn--primary">
          Ver o percurso completo
        </Link>
      </div>
    </div>
  );
}
