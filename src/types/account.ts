/**
 * Tipos da área "Conta e Progresso" (Fase 8).
 *
 * Tal como os restantes tipos do projeto, vivem separados dos componentes
 * (JSX = estrutura, TS = tipos/lógica/estado, CSS = design).
 */
import type { CourseProgress } from "./curriculum";
import type { UnlockedAchievement } from "./achievements";

/** Perfil local do utilizador (sem login: só um nome e um percurso preferido). */
export type UserProfile = {
  name: string;
  preferredPathId: string | null;
  createdAt: string; // ISO
  updatedAt: string; // ISO
};

/** Resumo do progresso de um percurso, calculado a partir dos dados reais (nunca com totais fixos). */
export type PathProgressSummary = {
  pathId: string;
  totalModules: number;
  completedModules: number;
  startedModules: number;
  status: "not-started" | "in-progress" | "completed";
  lastActiveModuleId: string | null;
};

/** Resumo do progresso em toda a plataforma (todos os percursos). */
export type GlobalProgressSummary = {
  totalModules: number;
  completedModules: number;
  percentage: number;
  paths: PathProgressSummary[];
  continueTarget: { pathId: string; moduleId: string } | null;
};

/** Um módulo concluído, já com os dados necessários para o mostrar/ligar na lista "Módulos concluídos". */
export type CompletedModuleEntry = {
  pathId: string;
  pathTitle: string;
  moduleId: string;
  moduleTitle: string;
  moduleOrder: number;
  completedAt: string | null;
  href: string;
};

/**
 * Estrutura exportada/importada em "Os meus dados" (Fase 8; a Fase 9 juntou
 * as medalhas e os simuladores utilizados e subiu a versão para 2 — os
 * ficheiros da versão 1 continuam a poder ser importados, ficando as
 * medalhas e o registo de simuladores vazios).
 */
export type ExportedData = {
  version: 2;
  exportedAt: string; // ISO
  profile: UserProfile | null;
  progress: Record<string, CourseProgress>;
  /** Medalhas desbloqueadas (Fase 9). */
  achievements: UnlockedAchievement[];
  /** Ids dos simuladores já utilizados (Fase 9). */
  toolsUsed: string[];
  /** Dias com atividade ("AAAA-MM-DD"). Os ficheiros mais antigos não o têm. */
  activityDays?: string[];
};
