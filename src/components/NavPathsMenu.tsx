import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { pathGroups } from "../data/pathGroups";
import { getCourseSlug } from "../data/routeSlugs";

type NavPathsMenuProps = {
  /** Chamado ao escolher uma ligação (fecha o menu móvel). */
  onNavigate: () => void;
};

const orderedCourses = [...pathGroups].sort((a, b) => a.order - b.order);

/**
 * Item "Percursos" da barra de navegação, com submenu dos cinco percursos.
 * Carregar em "Percursos" abre a página com todos; a seta abre o submenu
 * para entrar logo num percurso. No computador o submenu também abre ao
 * passar o rato por cima.
 */
export function NavPathsMenu({ onNavigate }: NavPathsMenuProps) {
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);

  // Fecha com Escape ou ao carregar fora do item.
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpen(false);
    };
    const handlePointerDown = (event: PointerEvent): void => {
      if (itemRef.current !== null && !itemRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  const handleNavigate = (): void => {
    setOpen(false);
    onNavigate();
  };

  return (
    <li ref={itemRef} className={`navbar__item navbar__item--dropdown ${open ? "navbar__item--open" : ""}`}>
      <div className="navbar__dropdown-head">
        <NavLink
          to="/percursos"
          className={({ isActive }) => `navbar__link ${isActive ? "navbar__link--active" : ""}`}
          onClick={handleNavigate}
        >
          Percursos
        </NavLink>
        <button
          type="button"
          className="navbar__dropdown-toggle"
          aria-expanded={open}
          aria-controls="submenu-percursos"
          aria-label={open ? "Fechar lista de percursos" : "Abrir lista de percursos"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
            <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <ul className="navbar__submenu" id="submenu-percursos">
        {orderedCourses.map((course) => (
          <li key={course.id}>
            <NavLink
              to={`/percursos/${getCourseSlug(course.id) ?? course.id}`}
              className={({ isActive }) => `navbar__submenu-link ${isActive ? "navbar__submenu-link--active" : ""}`}
              onClick={handleNavigate}
              data-tone={course.order}
            >
              {course.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}
