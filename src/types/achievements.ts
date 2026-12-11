/**
 * Tipos de medalhas, conquistas e certificados (Fase 9).
 *
 * Tal como os restantes tipos do projeto, vivem separados dos componentes
 * (JSX = estrutura, TS = tipos/lógica/estado, CSS = design).
 */
import type { CourseProgress, GlobalProgressSummary, UserProfile } from ".";

/** Categoria de medalhas, usada para agrupar a grelha na página Conquistas. */
export type AchievementCategory = "first-steps" | "paths" | "learning" | "tools";

/**
 * Dados reais (já lidos e validados) sobre os quais cada medalha é
 * avaliada. As regras de desbloqueio são funções puras sobre este contexto
 * — nunca consultam localStorage nem variáveis globais.
 */
export type AchievementContext = {
  profile: UserProfile | null;
  progress: GlobalProgressSummary;
  /** Progresso bruto por percurso (para condições sobre perguntas/atividades). */
  progressByPathId: Record<string, CourseProgress>;
  /** Ids dos simuladores já utilizados (chave `contacomigo:tools-used`). */
  toolsUsed: string[];
};

/** Definição de uma medalha: texto + ícone + condição de desbloqueio pura. */
export type AchievementDefinition = {
  id: string;
  title: string;
  description: string;
  /** Condição de desbloqueio em texto (mostrada nas medalhas bloqueadas). */
  condition: string;
  category: AchievementCategory;
  /** Identificador do ícone SVG (ver `AchievementIcon`). */
  icon: string;
  isUnlocked: (ctx: AchievementContext) => boolean;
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
