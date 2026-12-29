/**
 * Tipos de medalhas, conquistas e certificados (Fase 9).
 *
 * Tal como os restantes tipos do projeto, vivem separados dos componentes
 * (JSX = estrutura, TS = tipos/lógica/estado, CSS = design).
 */
import type { GlobalProgressSummary, UserProfile } from ".";
import type { ActivityStreak } from "../utils/activityDays";

/** "path": medalhas de um percurso. As outras são gerais, iguais para todos. */
export type AchievementCategory = "path" | "first-steps" | "days" | "lessons" | "answers" | "tools";

export type AchievementDifficulty = "easy" | "medium" | "hard";

/**
 * Dados reais (já lidos e validados) sobre os quais cada medalha é avaliada,
 * montados por `buildAchievementContext`. As regras são funções puras sobre
 * este contexto: nunca consultam localStorage nem variáveis globais.
 */
export type AchievementContext = {
  profile: UserProfile | null;
  progress: GlobalProgressSummary;
  toolsUsedCount: number;
  /** Perguntas certas, em todos os percursos. */
  correctAnswers: number;
  /** Aulas concluídas sem errar nenhuma pergunta. */
  perfectLessons: number;
  perfectLessonsByPathId: Record<string, number>;
  streak: ActivityStreak;
};

/** Definição de uma medalha: ganha-se quando `count` chega a `target`. */
export type AchievementDefinition = {
  id: string;
  title: string;
  /** Mostrada depois de ganha. */
  description: string;
  /** O que é preciso fazer (mostrada enquanto está bloqueada). */
  condition: string;
  category: AchievementCategory;
  /** Só nas medalhas de percurso. */
  pathId?: string;
  difficulty: AchievementDifficulty;
  /** Identificador do ícone SVG (ver `AchievementIcon`). */
  icon: string;
  /** O que se conta, no singular e no plural. Sem isto, não se mostra o que falta. */
  unit?: [singular: string, plural: string];
  count: (ctx: AchievementContext) => number;
  target: number;
  /** Segunda condição, além da contagem. */
  alsoRequires?: (ctx: AchievementContext) => boolean;
  /** Já não se pode ganhar; só aparece a quem a tem. */
  retired?: boolean;
};

/** Uma medalha desbloqueada, guardada em `contacomigo:achievements`. */
export type UnlockedAchievement = {
  id: string;
  /** Data (ISO) do momento em que foi desbloqueada. */
  unlockedAt: string;
};

/** Informação sobre o certificado de conclusão de um percurso. */
export type CertificateInfo = {
  pathId: string;
  pathTitle: string;
  /** Data (ISO) de conclusão: a do último módulo concluído nos dados, ou a guardada quando o percurso passou a concluído. */
  completedAt: string | null;
  available: boolean;
};
