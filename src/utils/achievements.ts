/**
 * Avaliação de medalhas e informação de certificados (Fase 9).
 *
 * Funções PURAS: recebem dados já lidos e devolvem resultados — nunca
 * leem localStorage nem têm efeitos secundários (a persistência dos novos
 * desbloqueios é feita por `useAchievements`, e a leitura/escrita bruta
 * vive em `achievementsStorage.ts`).
 */
import type {
  AchievementContext,
  AchievementDefinition,
  CertificateInfo,
  CourseProgress,
  UnlockedAchievement,
} from "../types";
import { achievementDefinitions } from "../data/achievements";
import { courses } from "../data/courses";
import { getCoursePath } from "../data/coursePaths";

/**
 * Avalia todas as medalhas sobre o contexto real e devolve os ids
 * satisfeitos, pela ordem das definições. Não atribui datas nem guarda
 * nada — isso é responsabilidade do hook, para a função se manter pura.
 */
export function evaluateAchievements(
  ctx: AchievementContext,
  definitions: AchievementDefinition[] = achievementDefinitions,
): string[] {
  return definitions.filter((definition) => definition.isUnlocked(ctx)).map((definition) => definition.id);
}

/**
 * Data (ISO) do último módulo concluído de um percurso, a partir dos dados
 * reais de progresso — `null` se o percurso não tiver datas guardadas
 * (dados de versões antigas) ou nenhum módulo concluído.
 */
export function getLatestModuleCompletedAt(
  progressByPathId: Record<string, CourseProgress>,
  pathId: string,
): string | null {
  const modules = Object.values(progressByPathId[pathId]?.modules ?? {});
  const dates = modules
    .map((moduleProgress) => moduleProgress.completedAt)
    .filter((completedAt): completedAt is string => typeof completedAt === "string" && completedAt !== "")
    .filter((completedAt) => !Number.isNaN(new Date(completedAt).getTime()));
  if (dates.length === 0) return null;
  return dates.reduce((latest, current) => (current > latest ? current : latest));
}

/**
 * Informação do certificado de um percurso: existe, está concluído e a
 * quando. A data de conclusão é a do último módulo concluído nos dados;
 * se os módulos não guardarem datas (dados antigos), usa a data guardada
 * em `contacomigo:path-completions` quando o percurso passou a concluído.
 * Nunca escreve nada — só lê os dados recebidos.
 */
export function getCertificateInfo(
  pathId: string,
  progressByPathId: Record<string, CourseProgress>,
  pathCompletionDates: Record<string, string>,
): CertificateInfo {
  const course = courses.find((candidate) => candidate.id === pathId);
  const coursePath = getCoursePath(pathId);
  const isCompleted =
    course !== undefined &&
    coursePath !== undefined &&
    coursePath.modules.length > 0 &&
    coursePath.modules.every(
      (moduleItem) => progressByPathId[pathId]?.modules[moduleItem.id]?.completed === true,
    );

  return {
    pathId,
    pathTitle: course?.title ?? pathId,
    completedAt: isCompleted
      ? (getLatestModuleCompletedAt(progressByPathId, pathId) ?? pathCompletionDates[pathId] ?? null)
      : null,
    available: isCompleted,
  };
}

/** Formata uma data ISO em português (ex.: "12/03/2026") para medalhas e certificado. */
export function formatUnlockedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric" });
}

/**
 * Junta a definição à data de desbloqueio, pela ordem das definições —
 * utilitário usado pela grelha de medalhas e pelo resumo da Conta.
 */
export function joinAchievementsWithDefinitions(
  unlocked: UnlockedAchievement[],
  definitions: AchievementDefinition[] = achievementDefinitions,
): Array<{ definition: AchievementDefinition; unlockedAt: string }> {
  const datesById = new Map(unlocked.map((entry) => [entry.id, entry.unlockedAt]));
  return definitions
    .filter((definition) => datesById.has(definition.id))
    .map((definition) => ({ definition, unlockedAt: datesById.get(definition.id) as string }));
}
