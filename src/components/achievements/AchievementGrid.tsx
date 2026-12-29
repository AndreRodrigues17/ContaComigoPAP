import type { AchievementContext, AchievementDefinition, UnlockedAchievement } from "../../types";
import { GENERAL_CATEGORIES } from "../../data/achievements";
import { courses } from "../../data/courses";
import { AchievementBadge } from "./AchievementBadge";
import "../../styles/Estilo-conquistas/AchievementGrid.css";

type AchievementGridProps = {
  /** As medalhas a mostrar, já escolhidas pela página. */
  definitions: AchievementDefinition[];
  unlockedMap: Record<string, UnlockedAchievement>;
  context: AchievementContext;
  /** Percurso da pessoa: as medalhas dele aparecem primeiro. */
  ownPathId: string | null;
};

type Group = { id: string; title: string; definitions: AchievementDefinition[] };

/**
 * Medalhas por grupos: primeiro as do percurso da pessoa, depois as gerais e
 * no fim as dos outros percursos, por ordem. Os grupos vazios não aparecem.
 */
export function AchievementGrid({ definitions, unlockedMap, context, ownPathId }: AchievementGridProps) {
  const pathGroups: Group[] = [...courses]
    .sort((a, b) => a.order - b.order)
    .map((course) => ({
      id: course.id,
      title: course.id === ownPathId ? `O teu percurso: ${course.title}` : course.title,
      definitions: definitions.filter((definition) => definition.pathId === course.id),
    }));
  const generalGroups: Group[] = GENERAL_CATEGORIES.map((category) => ({
    id: category.id,
    title: category.label,
    definitions: definitions.filter((definition) => definition.category === category.id),
  }));
  const groups = [
    ...pathGroups.filter((group) => group.id === ownPathId),
    ...generalGroups,
    ...pathGroups.filter((group) => group.id !== ownPathId),
  ].filter((group) => group.definitions.length > 0);

  return (
    <div className="achievement-grid">
      {groups.map((group) => (
        <section key={group.id} className="achievement-grid__category" aria-labelledby={`medalhas-${group.id}`}>
          <h2 className="achievement-grid__category-title" id={`medalhas-${group.id}`}>
            {group.title}
          </h2>
          <ul className="achievement-grid__list">
            {group.definitions.map((definition) => (
              <AchievementBadge
                key={definition.id}
                definition={definition}
                context={context}
                unlockedAt={unlockedMap[definition.id]?.unlockedAt}
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
