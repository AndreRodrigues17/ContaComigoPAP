import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import type { Theme } from "../types";
import { ThemeToggle } from "./ThemeToggle";
import { NavPathsMenu } from "./NavPathsMenu";
import { useProfile } from "../hooks/useProfile";
import "../styles/Estilo-layout/Navbar.css";

type NavbarProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

const BASE_NAV_LINKS = [
  { to: "/", label: "Início" },
  { to: "/percursos", label: "Percursos" },
  { to: "/ferramentas", label: "Ferramentas" },
  { to: "/conquistas", label: "Conquistas" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/sobre", label: "Sobre" },
  { to: "/assistente", label: "Assistente" },
];

/**
 * Barra de navegação principal: logótipo, ligações, ThemeToggle e menu mobile.
 * A página ativa é destacada automaticamente pelo NavLink (aria-current="page").
 * O item "Conta" (Fase 8) mostra o nome do perfil local, se existir (com
 * "Conta" como recurso, e sempre truncado por CSS para não quebrar o
 * layout com nomes longos).
 */
export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { profile } = useProfile();
  const accountLabel = profile !== null && profile.name.trim() !== "" ? profile.name : "Conta";
  const navLinks = [...BASE_NAV_LINKS, { to: "/conta", label: accountLabel }];

  const closeMenu = (): void => setMenuOpen(false);

  // Fecha o menu com a tecla Escape (o menu também fecha ao navegar,
  // através do onClick de cada ligação).
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link
          to="/"
          className="navbar__logo"
          aria-label="ContaComigo — Início"
          onClick={closeMenu}
        >
          <svg
            className="navbar__logo-icon"
            viewBox="0 0 64 64"
            width="36"
            height="36"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="60" height="60" rx="16" fill="#1d4ed8" />
            <circle cx="32" cy="26" r="12" fill="#ffffff" />
            <text
              x="32"
              y="31.5"
              textAnchor="middle"
              fontFamily="system-ui, sans-serif"
              fontSize="17"
              fontWeight="800"
              fill="#1d4ed8"
            >
              C
            </text>
            <path
              d="M20 44h24"
              stroke="#93c5fd"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M26 51h12"
              stroke="#ffffff"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
          <span className="navbar__logo-text">
            Conta<span className="navbar__logo-accent">Comigo</span>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Navegação principal">
          <ul
            className={`navbar__list ${menuOpen ? "navbar__list--open" : ""}`}
            id="menu-principal"
          >
            {navLinks.map((link) =>
              link.to === "/percursos" ? (
                <NavPathsMenu key={link.to} onNavigate={closeMenu} />
              ) : (
              <li key={link.to} className="navbar__item">
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    `navbar__link ${link.to === "/conta" ? "navbar__link--account" : ""} ${isActive ? "navbar__link--active" : ""}`
                  }
                  onClick={closeMenu}
                  title={link.to === "/conta" ? accountLabel : undefined}
                >
                  {link.to === "/conta" ? (
                    // Span próprio para o texto: o link é "display: flex" (para
                    // centrar o conteúdo verticalmente), e "text-overflow:
                    // ellipsis" não tem efeito num contentor flex — só funciona
                    // num elemento de texto normal, daí este span dedicado.
                    <span className="navbar__link-label">{link.label}</span>
                  ) : (
                    link.label
                  )}
                </NavLink>
              </li>
              ),
            )}
          </ul>
        </nav>

        <div className="navbar__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className={`navbar__burger ${menuOpen ? "navbar__burger--open" : ""}`}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
