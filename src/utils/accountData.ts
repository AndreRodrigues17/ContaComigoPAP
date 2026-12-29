/**
 * "Os meus dados" (Fase 8): exportação/importação/eliminação de todos os
 * dados locais do ContaComigo (perfil + progresso de todos os percursos).
 * Funções puras de validação/transformação, separadas do componente que as
 * usa (`DataManagement.tsx`) e dos hooks de leitura/escrita.
 */
import type { CourseProgress, ExportedData, ModuleProgress, UnlockedAchievement, UserProfile } from "../types";
import { coursePaths } from "../data/coursePaths";
import {
  PROGRESS_CHANGED_EVENT,
  createEmptyCourseProgress,
  isValidCourseProgress,
  progressStorageKey,
  writeCourseProgress,
} from "./progressStorage";
import { isValidProfile } from "../hooks/useProfile";
import {
  ACHIEVEMENTS_CHANGED_EVENT,
  PATH_COMPLETIONS_CHANGED_EVENT,
  isValidUnlockedAchievementList,
  mergeUnlockedAchievements,
  readUnlockedAchievements,
} from "./achievementsStorage";
import { TOOLS_USED_CHANGED_EVENT, isValidToolsUsedList, mergeToolsUsed, readToolsUsed } from "./toolsUsed";
import {
  ACTIVITY_DAYS_CHANGED_EVENT,
  isValidActivityDayList,
  mergeActivityDays,
  readActivityDays,
} from "./activityDays";
import { markPathReset } from "./syncState";

/**
 * Versão 2 (Fase 9): juntou `achievements` e `toolsUsed` ao ficheiro. Os
 * ficheiros da versão 1 (Fase 8) continuam a poder ser importados — ficam
 * com as medalhas e o registo de simuladores vazios.
 */
export const EXPORT_VERSION = 2 as const;

/**
 * Prefixo das chaves de localStorage que "Eliminar todos os dados" deve
 * apagar: perfil (`contacomigo:profile`) e progresso de cada percurso
 * (`contacomigo:progress:<id>`). Note-se que a preferência de tema
 * (`contacomigo-theme`, com hífen, não dois pontos) fica de fora de
 * propósito — eliminar os dados da conta não deve repor o tema visual.
 */
const APP_STORAGE_PREFIX = "contacomigo:";

/** Nome sugerido para o ficheiro de exportação. */
export const EXPORT_FILE_NAME = "contacomigo-dados.json";

/**
 * Recolhe o estado atual (perfil + progresso de todos os percursos com
 * conteúdo) numa estrutura versionada, pronta a ser transformada em JSON.
 */
export function buildExportData(profile: UserProfile | null): ExportedData {
  const progress: Record<string, CourseProgress> = {};
  for (const coursePath of coursePaths) {
    try {
      const raw = window.localStorage.getItem(progressStorageKey(coursePath.courseId));
      if (raw === null) continue;
      const parsed: unknown = JSON.parse(raw);
      if (isValidCourseProgress(parsed, coursePath.courseId)) {
        progress[coursePath.courseId] = parsed;
      }
    } catch {
      // Ignora percursos com dados corrompidos: a exportação continua com o resto.
    }
  }

  return {
    version: EXPORT_VERSION,
    exportedAt: new Date().toISOString(),
    profile,
    progress,
    achievements: readUnlockedAchievements(),
    toolsUsed: readToolsUsed(),
    activityDays: readActivityDays(),
  };
}

/** Os erros por pergunta são opcionais: os ficheiros mais antigos não os têm. */
function isValidQuestionErrors(value: unknown): boolean {
  if (value === undefined) return true;
  if (typeof value !== "object" || value === null) return false;
  return Object.values(value).every((count) => Number.isInteger(count) && count >= 0);
}

function isValidModuleProgress(value: unknown): value is ModuleProgress {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.moduleId === "string" &&
    typeof candidate.activitiesCompleted === "object" &&
    candidate.activitiesCompleted !== null &&
    typeof candidate.questionsCorrect === "object" &&
    candidate.questionsCorrect !== null &&
    isValidQuestionErrors(candidate.questionErrors) &&
    typeof candidate.completed === "boolean" &&
    (candidate.completedAt === null || typeof candidate.completedAt === "string")
  );
}

function isValidImportedCourseProgress(value: unknown, courseId: string): value is CourseProgress {
  if (!isValidCourseProgress(value, courseId)) return false;
  const modules = (value as CourseProgress).modules;
  return Object.values(modules).every((moduleProgress) => isValidModuleProgress(moduleProgress));
}

export type ImportValidationResult =
  | { ok: true; data: ExportedData }
  | { ok: false; error: string };

/**
 * Valida a estrutura, a versão e os tipos de um ficheiro importado, sem
 * escrever nada em localStorage. Só depois de `ok: true` é que os dados
 * devem ser aplicados (feito por `applyImportedData`), para nunca alterar
 * o estado atual com um ficheiro inválido.
 */
export function validateImportedData(raw: unknown): ImportValidationResult {
  if (typeof raw !== "object" || raw === null) {
    return { ok: false, error: "Este ficheiro não é uma cópia do ContaComigo. Escolhe o ficheiro que descarregaste em Exportar dados." };
  }
  const candidate = raw as Record<string, unknown>;

  // Aceita ficheiros da versão 1 (Fase 8, sem medalhas) e da versão 2
  // (Fase 9, com medalhas e simuladores utilizados).
  const fileVersion = candidate.version;
  if (fileVersion !== 1 && fileVersion !== EXPORT_VERSION) {
    return { ok: false, error: "Este ficheiro foi criado por uma versão diferente do ContaComigo e não pode ser importado." };
  }
  if (typeof candidate.exportedAt !== "string") {
    return { ok: false, error: "O ficheiro está danificado ou foi alterado. Escolhe outra cópia." };
  }
  if (candidate.profile !== null && !isValidProfile(candidate.profile)) {
    return { ok: false, error: "O perfil que está no ficheiro está danificado. Escolhe outra cópia." };
  }
  if (typeof candidate.progress !== "object" || candidate.progress === null) {
    return { ok: false, error: "O progresso que está no ficheiro está danificado. Escolhe outra cópia." };
  }

  // Campos da versão 2: obrigatórios e validados; na versão 1 ficam vazios.
  let achievements: UnlockedAchievement[] = [];
  let toolsUsed: string[] = [];
  let activityDays: string[] = [];
  if (fileVersion === EXPORT_VERSION) {
    if (!isValidUnlockedAchievementList(candidate.achievements)) {
      return { ok: false, error: "As medalhas que estão no ficheiro estão danificadas. Escolhe outra cópia." };
    }
    if (!isValidToolsUsedList(candidate.toolsUsed)) {
      return { ok: false, error: "Os simuladores que estão no ficheiro estão danificados. Escolhe outra cópia." };
    }
    if (candidate.activityDays !== undefined) {
      if (!isValidActivityDayList(candidate.activityDays)) {
        return { ok: false, error: "Os dias que estão no ficheiro estão danificados. Escolhe outra cópia." };
      }
      activityDays = candidate.activityDays;
    }
    achievements = candidate.achievements;
    toolsUsed = candidate.toolsUsed;
  }

  const progressEntries = Object.entries(candidate.progress as Record<string, unknown>);
  for (const [courseId, courseProgress] of progressEntries) {
    if (!isValidImportedCourseProgress(courseProgress, courseId)) {
      return { ok: false, error: "O progresso de um dos percursos que está no ficheiro está danificado. Escolhe outra cópia." };
    }
  }

  return {
    ok: true,
    data: {
      version: EXPORT_VERSION,
      exportedAt: candidate.exportedAt,
      profile: candidate.profile as UserProfile | null,
      progress: candidate.progress as Record<string, CourseProgress>,
      achievements,
      toolsUsed,
      activityDays,
    },
  };
}

/**
 * Aplica dados já validados: escreve o progresso de cada percurso em
 * localStorage (reutilizando `writeCourseProgress`, que também notifica a
 * aplicação para se atualizar de imediato). Os percursos que não vêm no
 * ficheiro ficam vazios — a importação SUBSTITUI o progresso atual, como o
 * diálogo de confirmação promete. A escrita do perfil é feita
 * por quem chama esta função, através de `useProfile().replaceProfile`,
 * para não duplicar a lógica de leitura/escrita do perfil aqui.
 */
export function applyImportedProgress(data: ExportedData): void {
  // Com conta, o progresso que lá está também é substituído.
  for (const coursePath of coursePaths) markPathReset(coursePath.courseId);
  for (const [courseId, courseProgress] of Object.entries(data.progress)) {
    writeCourseProgress(courseId, courseProgress);
  }
  for (const coursePath of coursePaths) {
    if (data.progress[coursePath.courseId] === undefined) {
      writeCourseProgress(coursePath.courseId, createEmptyCourseProgress(coursePath.courseId));
    }
  }
  // Medalhas e simuladores (Fase 9): juntar em vez de substituir — as
  // medalhas já desbloqueadas nunca se perdem numa importação; as que
  // vinham no ficheiro (e não estavam aqui) são restauradas.
  mergeUnlockedAchievements(data.achievements);
  mergeToolsUsed(data.toolsUsed);
  mergeActivityDays(data.activityDays ?? []);
}

/**
 * Remove só as chaves de localStorage geridas por esta aplicação (prefixo
 * "contacomigo"), sem nunca tocar noutras chaves que possam existir no
 * mesmo navegador.
 */
export function clearAllAppData(): void {
  const keysToRemove: string[] = [];
  try {
    for (let index = 0; index < window.localStorage.length; index += 1) {
      const key = window.localStorage.key(index);
      if (key !== null && key.startsWith(APP_STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // localStorage indisponível: não há nada persistido para remover.
  }

  // Notifica a aplicação (progresso, medalhas, datas de conclusão e simuladores)
  // para todos os hooks se atualizarem de imediato após a eliminação.
  for (const eventName of [
    PROGRESS_CHANGED_EVENT,
    ACHIEVEMENTS_CHANGED_EVENT,
    PATH_COMPLETIONS_CHANGED_EVENT,
    TOOLS_USED_CHANGED_EVENT,
    ACTIVITY_DAYS_CHANGED_EVENT,
  ]) {
    try {
      window.dispatchEvent(new CustomEvent(eventName));
    } catch {
      // Ambientes sem CustomEvent (muito improvável): sem atualização ao vivo, sem quebrar nada.
    }
  }
}
