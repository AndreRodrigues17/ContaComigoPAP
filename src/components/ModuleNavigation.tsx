import { Link } from "react-router-dom";
import "../styles/Estilo-navegacao-modulo/ModuleNavigation.css";

type ModuleNavigationProps = {
  courseHref: string;
  /** Título do percurso atual (ex.: "3.º Ciclo"), usado na mensagem de fim de percurso. */
  courseTitle: string;
  /** Módulo seguinte: omitido quando este é o último módulo do percurso. */
  nextModule?: { href: string; title: string };
  /** Título da aula seguinte do plano, quando ainda não está escrita: diz que está em breve. */
  upcomingTitle?: string;
};

/**
 * Navegação de fim de módulo: volta ao percurso ou avança para o seguinte.
 * No último módulo, mostra a mensagem de fim de percurso em vez do "próximo".
 */
export function ModuleNavigation({ courseHref, courseTitle, nextModule, upcomingTitle }: ModuleNavigationProps) {
  if (nextModule) {
    return (
      <div className="module-navigation">
        <p className="module-navigation__text">O que queres fazer agora?</p>
        <div className="module-navigation__actions">
          <Link to={courseHref} className="btn btn--outline">
            Voltar ao percurso
          </Link>
          <Link to={nextModule.href} className="btn btn--primary">
            Aula seguinte: {nextModule.title}
          </Link>
        </div>
      </div>
    );
  }

  if (upcomingTitle !== undefined) {
    return (
      <div className="module-navigation">
        <p className="module-navigation__text">
          A próxima aula, {upcomingTitle}, está em breve.
        </p>
        <div className="module-navigation__actions">
          <Link to={courseHref} className="btn btn--primary">
            Voltar ao percurso
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="module-navigation module-navigation--final">
      <p className="module-navigation__title">🎉 Chegaste ao fim do percurso {courseTitle}!</p>
      <p className="module-navigation__text">
        Quando tiveres todas as aulas concluídas, o certificado aparece em Conquistas.
      </p>
      <div className="module-navigation__actions">
        <Link to={courseHref} className="btn btn--primary">
          Ver o percurso completo
        </Link>
      </div>
    </div>
  );
}
