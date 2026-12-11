import { Link } from "react-router-dom";
import "../styles/Estilo-layout/Footer.css";

const FOOTER_LINKS = [
  { to: "/", label: "Início" },
  { to: "/percursos", label: "Percursos" },
  { to: "/ferramentas", label: "Ferramentas" },
  { to: "/sobre", label: "Sobre" },
  { to: "/conta", label: "Conta" },
];

/**
 * Rodapé do ContaComigo: nome, descrição, navegação e nota de projeto PAP.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__name">
            Conta<span className="footer__name-accent">Comigo</span>
          </p>
          <p className="footer__description">
            Plataforma de literacia financeira para crianças, jovens e adultos:
            aprende a poupar, planear e decidir melhor.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Navegação do rodapé">
          <p className="footer__heading">Navegação</p>
          <ul className="footer__list">
            {FOOTER_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__project">
          <p className="footer__heading">Projeto</p>
          <p className="footer__description">
            Projeto desenvolvido no âmbito da Prova de Aptidão Profissional
            (PAP).
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} ContaComigo · Literacia financeira para todos
        </p>
      </div>
    </footer>
  );
}
