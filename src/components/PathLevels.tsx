import { useState } from "react";
import type { Module, ModuleStatus, PathLevel, PlannedLesson } from "../types";
import { ModuleCard } from "./ModuleCard";
import "../styles/Estilo-niveis-percurso/PathLevels.css";

type PathLevelsProps = {
  levels: PathLevel[];
  /** Aulas já escritas do percurso. As outras do plano aparecem como "Em breve". */
  modules: Module[];
  getModuleStatus: (moduleId: string) => ModuleStatus;
  pathSlug: string;
  /** Aula a fazer a seguir: o nível dela abre logo. Sem ela, abre o nível 1. */
  nextModuleId?: string;
};

/** Linha de uma aula do plano que ainda não está escrita: igual às outras, mas sem ligação. */
function PlannedRow({ lesson }: { lesson: PlannedLesson }) {
  return (
    <article className="module-card module-card--planned" aria-labelledby={`module-${lesson.id}`}>
      <span className="module-card__order" aria-hidden="true">
        {lesson.order}
      </span>
      <div className="module-card__body">
        <h4 className="module-card__title" id={`module-${lesson.id}`}>
          {lesson.title}
        </h4>
        <p className="module-card__description">{lesson.description}</p>
      </div>
      <span className="badge module-card__status badge--soon">Em breve</span>
    </article>
  );
}

/**
 * Níveis de um percurso (ex.: Adultos): cada um abre e fecha, e tem os
 * blocos com as aulas por ordem. O nível da próxima aula abre sozinho, mas
 * qualquer um se pode abrir: nada está bloqueado.
 */
export function PathLevels({ levels, modules, getModuleStatus, pathSlug, nextModuleId }: PathLevelsProps) {
  const [initialOpenNumber] = useState(
    () =>
      levels.find((level) =>
        level.blocks.some((block) => block.lessons.some((lesson) => lesson.id === nextModuleId)),
      )?.number ?? levels[0]?.number,
  );

  return (
    <div className="path-levels">
      {levels.map((level) => {
        const lessons = level.blocks.flatMap((block) => block.lessons);
        const doneCount = lessons.filter(
          (lesson) => modules.some((moduleItem) => moduleItem.id === lesson.id) && getModuleStatus(lesson.id) === "completed",
        ).length;
        return (
          <details className="path-level" key={level.number} open={level.number === initialOpenNumber}>
            <summary className="path-level__summary">
              <h2 className="path-level__title">
                <span className="path-level__number">Nível {level.number}</span>
                <span className="path-level__name">{level.title}</span>
              </h2>
              <span className="path-level__count">
                {doneCount} de {lessons.length} aulas concluídas
              </span>
            </summary>
            <p className="path-level__description">{level.description}</p>
            {level.blocks.map((block) => (
              <section className="path-level__block" key={block.title} aria-labelledby={`bloco-${level.number}-${block.lessons[0]?.id}`}>
                <h3 className="path-level__block-title" id={`bloco-${level.number}-${block.lessons[0]?.id}`}>
                  {block.title}
                </h3>
                <div className="ledger">
                  {block.lessons.map((lesson) => {
                    const written = modules.find((moduleItem) => moduleItem.id === lesson.id);
                    return written !== undefined ? (
                      <ModuleCard
                        key={lesson.id}
                        module={written}
                        status={getModuleStatus(written.id)}
                        to={`/percursos/${pathSlug}/${written.id}`}
                        headingLevel="h4"
                      />
                    ) : (
                      <PlannedRow key={lesson.id} lesson={lesson} />
                    );
                  })}
                </div>
              </section>
            ))}
          </details>
        );
      })}
    </div>
  );
}
