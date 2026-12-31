/**
 * Funções puras de cálculo de progresso para a página Conta (Fase 8).
 *
 * Separadas dos componentes e dos hooks para poderem ser testadas e
 * reutilizadas sem qualquer dependência de React ou de localStorage — só
 * recebem os dados dos percursos (`Course`/`CoursePath`) e o progresso já
 * lido (`CourseProgress`), e devolvem os resumos tipados em
 * `types/account.ts`. Nenhum total é escrito à mão: contam-se sempre as
 * aulas reais de cada percurso (ou as planeadas, nos percursos por níveis).
 */
import type {
  CompletedModuleEntry,
  Course,
  CoursePath,
  CourseProgress,
  GlobalProgressSummary,
  PathProgressSummary,
} from "../types";
import { getPathTotal } from "../data/coursePaths";
import { getCourseSlug } from "../data/routeSlugs";

/**
 * Resume o progresso de um único percurso, a partir dos módulos reais
 * (`coursePath.modules`) e do progresso guardado (`CourseProgress`).
 * O total é o das aulas planeadas, por isso um percurso só fica concluído
 * quando todas estão feitas.
 */
export function summarizePath(coursePath: CoursePath, progress: CourseProgress): PathProgressSummary {
  const orderedModules = [...coursePath.modules].sort((a, b) => a.order - b.order);
  const totalModules = getPathTotal(coursePath);

  let completedModules = 0;
  let startedModules = 0;
  let lastActiveModuleId: string | null = null;
  let lastActiveOrder = -1;

  for (const moduleItem of orderedModules) {
    const moduleProgress = progress.modules[moduleItem.id];
    if (moduleProgress === undefined) continue;

    const hasAnyData =
      moduleProgress.completed ||
      Object.keys(moduleProgress.activitiesCompleted).length > 0 ||
      Object.keys(moduleProgress.questionsCorrect).length > 0;

    if (moduleProgress.completed) {
      completedModules += 1;
    } else if (hasAnyData) {
      startedModules += 1;
    }

    // O módulo "ativo" é o módulo com dados mais avançado que ainda não
    // está concluído (em curso); se não houver nenhum em curso, considera-se
    // o último módulo concluído (para "continuar" poder sugerir o seguinte).
    if (hasAnyData && !moduleProgress.completed && moduleItem.order > lastActiveOrder) {
      lastActiveModuleId = moduleItem.id;
      lastActiveOrder = moduleItem.order;
    }
  }

  let status: PathProgressSummary["status"] = "not-started";
  if (totalModules > 0 && completedModules === totalModules) {
    status = "completed";
  } else if (completedModules > 0 || startedModules > 0) {
    status = "in-progress";
  }

  return {
    pathId: coursePath.courseId,
    totalModules,
    completedModules,
    startedModules,
    status,
    lastActiveModuleId,
  };
}

/**
 * Encontra o módulo sugerido em "Continuar onde ficaste": o primeiro
 * módulo em curso (com dados mas não concluído) encontrado, seguindo a
 * ordem dos percursos fornecida; se não houver nenhum módulo em curso, mas
 * existir progresso (algum módulo concluído), sugere o próximo módulo por
 * começar do percurso preferido (ou do primeiro percurso com progresso).
 * Devolve `null` se não houver progresso nenhum ainda.
 */
export function findContinueTarget(
  coursePaths: CoursePath[],
  progressByPathId: Record<string, CourseProgress>,
  preferredPathId: string | null,
): { pathId: string; moduleId: string } | null {
  const summaries = coursePaths.map((coursePath) => ({
    coursePath,
    summary: summarizePath(coursePath, progressByPathId[coursePath.courseId] ?? { courseId: coursePath.courseId, modules: {} }),
  }));

  // 1) Preferir um módulo em curso; se houver percurso preferido com um
  // módulo em curso, esse ganha prioridade.
  const preferred = summaries.find((entry) => entry.coursePath.courseId === preferredPathId);
  if (preferred?.summary.lastActiveModuleId !== null && preferred?.summary.lastActiveModuleId !== undefined) {
    return { pathId: preferred.coursePath.courseId, moduleId: preferred.summary.lastActiveModuleId };
  }

  const anyInProgress = summaries.find((entry) => entry.summary.lastActiveModuleId !== null);
  if (anyInProgress?.summary.lastActiveModuleId !== null && anyInProgress?.summary.lastActiveModuleId !== undefined) {
    return { pathId: anyInProgress.coursePath.courseId, moduleId: anyInProgress.summary.lastActiveModuleId };
  }

  // 2) Sem nenhum módulo em curso: se houver progresso (módulos concluídos)
  // nalgum percurso, sugere o módulo seguinte desse percurso (o preferido
  // primeiro, senão o primeiro percurso com progresso).
  const candidates = preferred !== undefined ? [preferred, ...summaries] : summaries;
  for (const entry of candidates) {
    if (entry.summary.completedModules === 0) continue;
    if (entry.summary.status === "completed") continue;
    const orderedModules = [...entry.coursePath.modules].sort((a, b) => a.order - b.order);
    const nextModule = orderedModules.find((moduleItem) => {
      const moduleProgress = progressByPathId[entry.coursePath.courseId]?.modules[moduleItem.id];
      return moduleProgress?.completed !== true;
    });
    if (nextModule !== undefined) {
      return { pathId: entry.coursePath.courseId, moduleId: nextModule.id };
    }
  }

  return null;
}

/**
 * Resume o progresso em toda a plataforma: total de módulos (calculado a
 * partir dos percursos reais, nunca escrito à mão), módulos concluídos,
 * percentagem, resumo por percurso e o alvo de "continuar".
 */
export function summarizeGlobal(
  courses: Course[],
  coursePaths: CoursePath[],
  progressByPathId: Record<string, CourseProgress>,
  preferredPathId: string | null,
): GlobalProgressSummary {
  const orderedCourses = [...courses].sort((a, b) => a.order - b.order);

  const paths: PathProgressSummary[] = orderedCourses.map((course) => {
    const coursePath = coursePaths.find((path) => path.courseId === course.id);
    if (coursePath === undefined) {
      return {
        pathId: course.id,
        totalModules: 0,
        completedModules: 0,
        startedModules: 0,
        status: "not-started",
        lastActiveModuleId: null,
      };
    }
    return summarizePath(coursePath, progressByPathId[course.id] ?? { courseId: course.id, modules: {} });
  });

  const totalModules = paths.reduce((sum, path) => sum + path.totalModules, 0);
  const completedModules = paths.reduce((sum, path) => sum + path.completedModules, 0);
  const percentage = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const continueTarget = findContinueTarget(coursePaths, progressByPathId, preferredPathId);

  return { totalModules, completedModules, percentage, paths, continueTarget };
}

/**
 * Lista todos os módulos já concluídos em qualquer percurso, com os dados
 * necessários para os mostrar e ligar na secção "Módulos concluídos" da
 * página Conta — ordenados do mais recente para o mais antigo (quando a
 * data de conclusão está disponível), depois por percurso e ordem do módulo.
 */
export function listCompletedModules(
  courses: Course[],
  coursePaths: CoursePath[],
  progressByPathId: Record<string, CourseProgress>,
): CompletedModuleEntry[] {
  const entries: CompletedModuleEntry[] = [];

  for (const course of courses) {
    const coursePath = coursePaths.find((path) => path.courseId === course.id);
    if (coursePath === undefined) continue;
    const progress = progressByPathId[course.id];
    if (progress === undefined) continue;
    const slug = getCourseSlug(course.id) ?? course.id;

    for (const moduleItem of coursePath.modules) {
      const moduleProgress = progress.modules[moduleItem.id];
      if (moduleProgress?.completed !== true) continue;
      entries.push({
        pathId: course.id,
        pathTitle: course.title,
        moduleId: moduleItem.id,
        moduleTitle: moduleItem.title,
        moduleOrder: moduleItem.order,
        completedAt: moduleProgress.completedAt,
        href: `/percursos/${slug}/${moduleItem.id}`,
      });
    }
  }

  return entries.sort((a, b) => {
    if (a.completedAt !== null && b.completedAt !== null) {
      return b.completedAt.localeCompare(a.completedAt);
    }
    if (a.completedAt !== b.completedAt) return a.completedAt === null ? 1 : -1;
    return a.pathTitle.localeCompare(b.pathTitle) || a.moduleOrder - b.moduleOrder;
  });
}
