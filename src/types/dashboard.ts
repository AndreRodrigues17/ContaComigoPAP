/**
 * Tipos do Dashboard (Fase 10).
 *
 * Tal como os restantes tipos do projeto, vivem separados dos componentes
 * (JSX = estrutura, TS = tipos/lógica/estado, CSS = design).
 */
import type { UnlockedAchievement } from "./achievements";

/** Os 4 indicadores rápidos do topo do Dashboard (totais sempre calculados dos dados). */
export type DashboardSummary = {
  modules: { completed: number; total: number };
  paths: { completed: number; total: number };
  achievements: { unlocked: number; total: number };
  tools: { used: number; total: number };
};

/** Uma sugestão dos "Próximos passos" (máximo 3, gerada por regras simples). */
export type NextStep = {
  id: string;
  /** Texto curto da sugestão. */
  text: string;
  /** Rota de destino da sugestão. */
  to: string;
};

/**
 * A medalha bloqueada mais próxima de desbloquear. `remainingText` só é
 * preenchido quando o que falta é calculável com os dados existentes;
 * caso contrário a medalha é omitida (nunca se inventa progresso).
 */
export type NextAchievementHint = {
  achievementId: string;
  remainingText: string;
};

/** Estado de utilização de um simulador, para a lista do Dashboard. */
export type ToolStatus = {
  toolId: string;
  used: boolean;
};

/** Tudo o que o Dashboard mostra, calculado a partir dos dados reais. */
export type DashboardData = {
  summary: DashboardSummary;
  currentPathId: string | null;
  continueTarget: { pathId: string; moduleId: string } | null;
  /** Até 3 medalhas desbloqueadas mais recentes. */
  recentAchievements: UnlockedAchievement[];
  nextAchievement: NextAchievementHint | null;
  /** Até 3 sugestões, por ordem de prioridade. */
  nextSteps: NextStep[];
  toolsStatus: ToolStatus[];
};

/** Um evento da lista "Atividade recente" (módulo concluído ou medalha). */
export type RecentActivityItem = {
  /** Identificador único do evento (id da medalha ou `pathId:moduleId`). */
  id: string;
  kind: "module" | "achievement";
  /** Título do evento (ex.: título do módulo ou da medalha). */
  title: string;
  /** Contexto extra (ex.: percurso do módulo). */
  detail: string;
  /** Data (ISO) do evento. */
  date: string;
};
