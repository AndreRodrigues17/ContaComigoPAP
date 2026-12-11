import { Link } from "react-router-dom";
import type { CompletedModuleEntry } from "../../types";
import "../../styles/Estilo-conta/CompletedModulesList.css";

type CompletedModulesListProps = {
  entries: CompletedModuleEntry[];
};

/** Agrupa os módulos concluídos por percurso, mantendo a ordem já vinda de `listCompletedModules`. */
function groupByPath(entries: CompletedModuleEntry[]): Map<string, CompletedModuleEntry[]> {
  const groups = new Map<string, CompletedModuleEntry[]>();
  for (const entry of entries) {
    const existing = groups.get(entry.pathTitle) ?? [];
    existing.push(entry);
    groups.set(entry.pathTitle, existing);
  }
  return groups;
}

/** Lista de módulos concluídos, agrupada por percurso (Fase 8), com estado vazio explicativo. */
export function CompletedModulesList({ entries }: CompletedModulesListProps) {
  if (entries.length === 0) {
    return (
      <p className="completed-modules__empty">
        Ainda não concluíste nenhum módulo. Continua a explorar os percursos — cada módulo concluído vai aparecer
        aqui.
      </p>
    );
  }

  const groups = groupByPath(entries);

  return (
    <div className="completed-modules">
      {[...groups.entries()].map(([pathTitle, moduleEntries]) => (
        <section className="completed-modules__group" key={pathTitle} aria-label={`Módulos concluídos em ${pathTitle}`}>
          <h3 className="completed-modules__group-title">{pathTitle}</h3>
          <ul className="completed-modules__list">
            {moduleEntries.map((entry) => (
              <li key={entry.moduleId} className="completed-modules__item">
                <Link to={entry.href} className="completed-modules__link">
                  Módulo {entry.moduleOrder} · {entry.moduleTitle}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
