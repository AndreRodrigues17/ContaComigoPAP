import type { AchievementDefinition, UnlockedAchievement } from "../../types";
import { ACHIEVEMENT_CATEGORY_LABELS, ACHIEVEMENT_CATEGORY_ORDER } from "../../data/achievements";
import { AchievementBadge } from "./AchievementBadge";
import "../../styles/Estilo-conquistas/AchievementGrid.css";

type AchievementGridProps = {
  definitions: AchievementDefinition[];
  unlockedMap: Record<string, UnlockedAchievement>;
};

/**
 * Grelha de medalhas agrupadas por categoria (Fase 9): desbloqueadas a
 * cores com data, bloqueadas em cinzento com a condição visível.
 * A grelha adapta o número de colunas à largura (CSS).
 */
export function AchievementGrid({ definitions, unlockedMap }: AchievementGridProps) {
  return (
    <div className="achievement-grid">
      {ACHIEVEMENT_CATEGORY_ORDER.map((category) => {
        const categoryDefinitions = definitions.filter((definition) => definition.category === category);
        if (categoryDefinitions.length === 0) return null;
        return (
          <section
            key={category}
            className="achievement-grid__category"
            aria-labelledby={`achievement-category-${category}`}
          >
            <h2 className="achievement-grid__category-title" id={`achievement-category-${category}`}>
              {ACHIEVEMENT_CATEGORY_LABELS[category]}
            </h2>
            <ul className="achievement-grid__list">
              {categoryDefinitions.map((definition) => (
                <AchievementBadge
                  key={definition.id}
                  definition={definition}
                  unlockedAt={unlockedMap[definition.id]?.unlockedAt}
                />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
