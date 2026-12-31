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
  GlobalProgressSummary,
  ModuleProgress,
  UnlockedAchievement,
  UserProfile,
} from "../types";
import { achievementDefinitions } from "../data/achievements";
import { courses } from "../data/courses";
import { coursePaths, getCoursePath, getPathTotal } from "../data/coursePaths";
import { tools } from "../data/tools";
import { computeStreak, toDay } from "./activityDays";

/** Verdadeiro quando a aula está concluída e todas as perguntas foram certas à primeira. */
function isPerfectLesson(questionIds: string[], moduleProgress: ModuleProgress | undefined): boolean {
  if (moduleProgress?.completed !== true || questionIds.length === 0) return false;
  return questionIds.every(
    (id) => moduleProgress.questionsCorrect[id] === true && moduleProgress.questionErrors?.[id] === 0,
  );
}

/** Junta os dados guardados nas contagens de que as medalhas precisam. */
export function buildAchievementContext(input: {
  profile: UserProfile | null;
  progress: GlobalProgressSummary;
  progressByPathId: Record<string, CourseProgress>;
  toolsUsed: string[];
  activityDays: string[];
  now: Date;
}): AchievementContext {
  const { profile, progress, progressByPathId, toolsUsed, activityDays, now } = input;
  const perfectLessonsByPathId: Record<string, number> = {};
  // Os dias em que concluiu aulas também contam, mesmo os de antes de os dias
  // serem guardados.
  const days = [...activityDays];
  let correctAnswers = 0;
  let perfectLessons = 0;

  for (const { courseId, modules } of coursePaths) {
    const saved = progressByPathId[courseId]?.modules ?? {};
    let perfectInPath = 0;
    for (const moduleItem of modules) {
      const moduleProgress = saved[moduleItem.id];
      if (moduleProgress === undefined) continue;
      const questionIds = moduleItem.lessons.flatMap((lesson) => lesson.questions.map((question) => question.id));
      correctAnswers += questionIds.filter((id) => moduleProgress.questionsCorrect[id] === true).length;
      if (isPerfectLesson(questionIds, moduleProgress)) perfectInPath += 1;
      const completedDay = moduleProgress.completedAt ? toDay(new Date(moduleProgress.completedAt)) : null;
      if (completedDay !== null) days.push(completedDay);
    }
    perfectLessonsByPathId[courseId] = perfectInPath;
    perfectLessons += perfectInPath;
  }

  return {
    profile,
    progress,
    toolsUsedCount: tools.filter((tool) => toolsUsed.includes(tool.id)).length,
    correctAnswers,
    perfectLessons,
    perfectLessonsByPathId,
    streak: computeStreak(days, toDay(now) ?? ""),
  };
}

/** Contagem atual de uma medalha, sem passar da meta. */
export function getAchievementCount(definition: AchievementDefinition, ctx: AchievementContext): number {
  return Math.min(definition.count(ctx), definition.target);
}

/**
 * Avalia todas as medalhas sobre o contexto real e devolve os ids
 * satisfeitos, pela ordem das definições. Não atribui datas nem guarda
 * nada — isso é responsabilidade do hook, para a função se manter pura.
 */
export function evaluateAchievements(
  ctx: AchievementContext,
  definitions: AchievementDefinition[] = achievementDefinitions,
): string[] {
  return definitions
    .filter((definition) => definition.retired !== true)
    .filter((definition) => definition.count(ctx) >= definition.target && definition.alsoRequires?.(ctx) !== false)
    .map((definition) => definition.id);
}

/**
 * Medalhas a mostrar a quem escolheu um percurso: as gerais, as do seu
 * percurso e as que já ganhou noutros. Sem percurso escolhido, todas.
 */
export function getVisibleAchievements(
  definitions: AchievementDefinition[],
  unlockedIds: Set<string>,
  pathId: string | null,
): AchievementDefinition[] {
  return definitions.filter((definition) => {
    if (unlockedIds.has(definition.id)) return true;
    if (definition.retired === true) return false;
    return definition.category !== "path" || pathId === null || definition.pathId === pathId;
  });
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
  // Só há certificado quando todas as aulas planeadas estão concluídas
  // (as que ainda não existem contam como por fazer).
  const completedCount =
    coursePath?.modules.filter((moduleItem) => progressByPathId[pathId]?.modules[moduleItem.id]?.completed === true)
      .length ?? 0;
  const total = coursePath !== undefined ? getPathTotal(coursePath) : 0;
  const isCompleted = course !== undefined && total > 0 && completedCount === total;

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
