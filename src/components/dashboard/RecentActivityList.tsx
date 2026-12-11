import type { RecentActivityItem } from "../../types";
import { formatUnlockedDate } from "../../utils/achievements";
import "../../styles/Estilo-dashboard/RecentActivityList.css";

type RecentActivityListProps = {
  items: RecentActivityItem[];
};

/**
 * "Atividade recente" do Dashboard (Fase 10): últimos módulos concluídos e
 * medalhas desbloqueadas, com data. A secção só é renderizada quando há
 * dados (decisão da página).
 */
export function RecentActivityList({ items }: RecentActivityListProps) {
  return (
    <ul className="recent-activity">
      {items.map((item) => (
        <li key={item.id} className="recent-activity__item">
          <span className={`recent-activity__icon recent-activity__icon--${item.kind}`} aria-hidden="true">
            {item.kind === "module" ? "✓" : "🏅"}
          </span>
          <span className="recent-activity__body">
            <span className="recent-activity__title">{item.title}</span>
            <span className="recent-activity__detail">{item.detail}</span>
          </span>
          <span className="recent-activity__date">{formatUnlockedDate(item.date)}</span>
        </li>
      ))}
    </ul>
  );
}
