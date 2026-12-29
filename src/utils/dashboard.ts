/**
 * Cálculos do Dashboard (Fase 10).
 *
 * Funções PURAS: recebem dados já lidos/validados e devolvem resultados —
 * nunca leem localStorage nem têm efeitos secundários. A junção dos hooks
 * existentes é feita por `useDashboard`, e os componentes só renderizam.
 *
 * Nenhum total é escrito à mão: módulos, percursos, medalhas e simuladores
 * derivam sempre dos dados recebidos.
 */
import type {
  AchievementContext,
  AchievementDefinition,
  Course,
  CoursePath,
  CourseProgress,
  DashboardSummary,
  GlobalProgressSummary,
  NextAchievementHint,
  NextStep,
  PathProgressSummary,
  RecentActivityItem,
  Tool,
  ToolStatus,
  UnlockedAchievement,
  UserProfile,
} from "../types";
import { joinAchievementsWithDefinitions } from "./achievements";
import { getCourseSlug } from "../data/routeSlugs";

/** Limite de sugestões nos "Próximos passos". */
const NEXT_STEPS_LIMIT = 3;
/** Limite de eventos na "Atividade recente". */
const RECENT_ACTIVITY_LIMIT = 5;

/**
 * Os 4 indicadores rápidos do topo. Os totais de medalhas e simuladores
 * chegam já calculados (de `useAchievements` e dos dados das ferramentas).
 */
export function buildDashboardSummary(
  progress: GlobalProgressSummary,
  achievementsUnlocked: number,
  achievementsTotal: number,
  toolsUsedCount: number,
  toolsTotal: number,
): DashboardSummary {
  return {
    modules: { completed: progress.completedModules, total: progress.totalModules },
    paths: {
      completed: progress.paths.filter((path) => path.status === "completed").length,
      total: progress.paths.length,
    },
    achievements: { unlocked: achievementsUnlocked, total: achievementsTotal },
    tools: { used: toolsUsedCount, total: toolsTotal },
  };
}

/** Data (ISO) do último módulo concluído de um percurso ("" se não houver datas). */
function latestCompletedAt(progressByPathId: Record<string, CourseProgress>, pathId: string): string {
  const dates = Object.values(progressByPathId[pathId]?.modules ?? {})
    .map((moduleProgress) => moduleProgress.completedAt ?? "")
    .filter((date) => date !== "");
  if (dates.length === 0) return "";
  return dates.reduce((latest, current) => (current > latest ? current : latest));
}

function courseOrder(orderedCourseIds: string[], pathId: string): number {
  const index = orderedCourseIds.indexOf(pathId);
  return index === -1 ? Number.MAX_SAFE_INTEGER : index;
}

/**
 * O percurso atual, pela regra: o do último módulo ativo (módulos em curso
 * têm prioridade — é onde o utilizador está; entre eles, o que tem a
 * conclusão mais recente; desempate pela ordem dos percursos); se não
 * houver atividade, o percurso preferido; se não houver, nenhum.
 */
export function getCurrentPathId(
  progressByPathId: Record<string, CourseProgress>,
  preferredPathId: string | null,
  summaries: PathProgressSummary[],
  orderedCourseIds: string[],
): string | null {
  const inProgress = summaries.filter((summary) => summary.startedModules > 0 && summary.status !== "completed");
  const active = inProgress.length > 0 ? inProgress : summaries.filter((summary) => summary.status === "completed");

  if (active.length > 0) {
    const sorted = [...active].sort((a, b) => {
      const latestA = latestCompletedAt(progressByPathId, a.pathId);
      const latestB = latestCompletedAt(progressByPathId, b.pathId);
      if (latestA !== latestB) return latestB > latestA ? 1 : -1;
      return courseOrder(orderedCourseIds, a.pathId) - courseOrder(orderedCourseIds, b.pathId);
    });
    return sorted[0].pathId;
  }

  if (preferredPathId !== null && summaries.some((summary) => summary.pathId === preferredPathId)) {
    return preferredPathId;
  }
  return null;
}

/** Constrói o passo "módulo em curso" (regra 2), com o texto adequado ao estado do módulo. */
function buildContinueStep(
  continueTarget: { pathId: string; moduleId: string },
  courses: Course[],
  coursePaths: CoursePath[],
  progressByPathId: Record<string, CourseProgress>,
): NextStep | null {
  const course = courses.find((candidate) => candidate.id === continueTarget.pathId);
  const coursePath = coursePaths.find((candidate) => candidate.courseId === continueTarget.pathId);
  const moduleItem = coursePath?.modules.find((candidate) => candidate.id === continueTarget.moduleId);
  const slug = getCourseSlug(continueTarget.pathId);
  if (course === undefined || coursePath === undefined || moduleItem === undefined || slug === undefined) {
    return null;
  }
  const moduleProgress = progressByPathId[continueTarget.pathId]?.modules[continueTarget.moduleId];
  const hasStarted =
    moduleProgress !== undefined &&
    (moduleProgress.completed ||
      Object.keys(moduleProgress.activitiesCompleted).length > 0 ||
      Object.keys(moduleProgress.questionsCorrect).length > 0);
  return {
    id: "continuar-modulo",
    text: hasStarted ? `Continua a aula "${moduleItem.title}".` : `Começa a aula "${moduleItem.title}".`,
    to: `/percursos/${slug}/${moduleItem.id}`,
  };
}

/**
 * A medalha bloqueada a que falta menos, com o que falta em texto. Só entram
 * as que têm uma contagem (`unit`) e as gerais ou do percurso atual; `null`
 * se não houver nenhuma. Em caso de empate, ganha a primeira da lista.
 */
export function findNextAchievement(
  ctx: AchievementContext,
  definitions: AchievementDefinition[],
  unlockedIds: Set<string>,
  currentPathId: string | null,
): NextAchievementHint | null {
  let best: { hint: NextAchievementHint; remaining: number } | null = null;

  for (const definition of definitions) {
    if (definition.unit === undefined || definition.retired === true || unlockedIds.has(definition.id)) continue;
    if (definition.category === "path" && definition.pathId !== currentPathId) continue;
    const remaining = definition.target - definition.count(ctx);
    // Contagem feita, mas com outra condição por cumprir: não se sabe resumir o que falta.
    if (remaining <= 0) continue;
    if (best !== null && best.remaining <= remaining) continue;
    const [singular, plural] = definition.unit;
    const remainingText = remaining === 1 ? `Falta 1 ${singular}` : `Faltam ${remaining} ${plural}`;
    best = { hint: { achievementId: definition.id, remainingText }, remaining };
  }

  return best?.hint ?? null;
}

/**
 * "Próximos passos": regras simples e determinísticas, por ordem de
 * prioridade, máximo 3 (ver secção 5 da fase). Se estiver tudo concluído,
 * devolve [] — a página mostra então uma mensagem de parabéns, sem novas
 * tarefas.
 */
export function buildNextSteps(input: {
  profile: UserProfile | null;
  progress: GlobalProgressSummary;
  continueTarget: { pathId: string; moduleId: string } | null;
  currentPathId: string | null;
  progressByPathId: Record<string, CourseProgress>;
  tools: Tool[];
  toolsUsed: string[];
  courses: Course[];
  coursePaths: CoursePath[];
}): NextStep[] {
  const { profile, progress, continueTarget, currentPathId, progressByPathId, tools, toolsUsed, courses, coursePaths } =
    input;
  const isAllDone = progress.totalModules > 0 && progress.completedModules === progress.totalModules;
  if (isAllDone) return [];

  const steps: NextStep[] = [];

  // 1. Sem perfil → criar perfil.
  if (profile === null) {
    steps.push({
      id: "criar-perfil",
      text: "Cria o teu perfil, para te tratarmos pelo nome.",
      to: "/conta",
    });
  }

  // 2. Módulo em curso (ou próximo a fazer) → continuar.
  if (continueTarget !== null) {
    const step = buildContinueStep(continueTarget, courses, coursePaths, progressByPathId);
    if (step !== null) steps.push(step);
  }

  // 3. Percurso preferido ainda sem progresso → começá-lo (sem repetir o passo anterior).
  const preferredPathId = profile?.preferredPathId ?? null;
  if (preferredPathId !== null && preferredPathId !== continueTarget?.pathId) {
    const preferredSummary = progress.paths.find((path) => path.pathId === preferredPathId);
    const preferredCourse = courses.find((candidate) => candidate.id === preferredPathId);
    const slug = getCourseSlug(preferredPathId);
    if (
      preferredSummary !== undefined &&
      preferredSummary.completedModules === 0 &&
      preferredSummary.startedModules === 0 &&
      preferredCourse !== undefined &&
      slug !== undefined
    ) {
      steps.push({
        id: "comecar-preferido",
        text: `Começa o teu percurso preferido: ${preferredCourse.title}.`,
        to: `/percursos/${slug}`,
      });
    }
  }

  // 4. Percurso concluído com certificado → vê-lo (o mais recentemente concluído).
  const completedPath = progress.paths
    .filter((path) => path.status === "completed")
    .sort((a, b) => {
      const latestA = latestCompletedAt(progressByPathId, a.pathId);
      const latestB = latestCompletedAt(progressByPathId, b.pathId);
      if (latestA !== latestB) return latestB > latestA ? 1 : -1;
      return courseOrder(courses.map((course) => course.id), a.pathId) - courseOrder(courses.map((course) => course.id), b.pathId);
    })[0];
  if (completedPath !== undefined) {
    const course = courses.find((candidate) => candidate.id === completedPath.pathId);
    if (course !== undefined) {
      steps.push({
        id: "ver-certificado",
        text: `Vê o teu certificado do percurso ${course.title}.`,
        to: `/certificado/${completedPath.pathId}`,
      });
    }
  }

  // 5. Simulador por experimentar relacionado com o percurso atual.
  if (currentPathId !== null) {
    const relatedTool = tools.find(
      (tool) =>
        tool.status === "available" &&
        !toolsUsed.includes(tool.id) &&
        tool.relatedPathIds?.includes(currentPathId) === true,
    );
    if (relatedTool !== undefined) {
      steps.push({
        id: "experimentar-simulador",
        text: `Experimenta o simulador "${relatedTool.title}".`,
        to: `/ferramentas/${relatedTool.id}`,
      });
    }
  }

  // 6. Tudo concluído → tratado no início (devolve []).
  return steps.slice(0, NEXT_STEPS_LIMIT);
}

/** Estado "Já utilizado"/"Por experimentar" dos simuladores, pela ordem dos dados. */
export function buildToolsStatus(tools: Tool[], toolsUsed: string[]): ToolStatus[] {
  return tools.map((tool) => ({ toolId: tool.id, used: toolsUsed.includes(tool.id) }));
}

/**
 * "Atividade recente": junta módulos concluídos (data real do módulo) e
 * medalhas desbloqueadas, do mais recente para o mais antigo, limitado a
 * `limit` eventos. Só devolve eventos com data — se não houver dados, a
 * secção é omitida na página (sem alterar nenhum modelo).
 */
export function buildRecentActivity(
  courses: Course[],
  coursePaths: CoursePath[],
  progressByPathId: Record<string, CourseProgress>,
  unlocked: UnlockedAchievement[],
  definitions: AchievementDefinition[],
  limit: number = RECENT_ACTIVITY_LIMIT,
): RecentActivityItem[] {
  const items: RecentActivityItem[] = [];

  for (const coursePath of coursePaths) {
    const course = courses.find((candidate) => candidate.id === coursePath.courseId);
    for (const moduleItem of coursePath.modules) {
      const completedAt = progressByPathId[coursePath.courseId]?.modules[moduleItem.id]?.completedAt;
      if (typeof completedAt === "string" && completedAt !== "") {
        items.push({
          id: `${coursePath.courseId}:${moduleItem.id}`,
          kind: "module",
          title: moduleItem.title,
          detail: course?.title ?? coursePath.courseId,
          date: completedAt,
        });
      }
    }
  }

  for (const { definition, unlockedAt } of joinAchievementsWithDefinitions(unlocked, definitions)) {
    items.push({
      id: `medalha:${definition.id}`,
      kind: "achievement",
      title: definition.title,
      detail: "Medalha desbloqueada",
      date: unlockedAt,
    });
  }

  return items
    .filter((item) => !Number.isNaN(new Date(item.date).getTime()))
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, limit);
}
