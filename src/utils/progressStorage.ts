/**
 * Leitura/escrita do progresso de um percurso em localStorage (Fase 2/6),
 * extraído de `useProgress.ts` (Fase 8) para poder ser reutilizado também
 * por `useGlobalProgress.ts`, sem duplicar a lógica de leitura/validação
 * defensiva nem a chave de armazenamento.
 */
import type { CourseProgress, ModuleProgress } from "../types";

const STORAGE_PREFIX = "contacomigo:progress:";

/** Nome do evento disparado sempre que o progresso de um percurso é escrito,
 * para que outras partes da aplicação (ex.: a página Conta) possam
 * atualizar-se de imediato, mesmo dentro do mesmo separador do navegador
 * (o evento nativo "storage" só dispara em separadores diferentes). */
export const PROGRESS_CHANGED_EVENT = "contacomigo:progress-changed";

export function progressStorageKey(courseId: string): string {
  return `${STORAGE_PREFIX}${courseId}`;
}

export function createEmptyModuleProgress(moduleId: string): ModuleProgress {
  return {
    moduleId,
    activitiesCompleted: {},
    questionsCorrect: {},
    completed: false,
    completedAt: null,
  };
}

export function createEmptyCourseProgress(courseId: string): CourseProgress {
  return { courseId, modules: {} };
}

/** Confirma, de forma defensiva, que os dados lidos têm a forma esperada. */
export function isValidCourseProgress(value: unknown, courseId: string): value is CourseProgress {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return candidate.courseId === courseId && typeof candidate.modules === "object" && candidate.modules !== null;
}

export function readCourseProgress(courseId: string): CourseProgress {
  try {
    const raw = window.localStorage.getItem(progressStorageKey(courseId));
    if (raw === null) return createEmptyCourseProgress(courseId);
    const parsed: unknown = JSON.parse(raw);
    if (!isValidCourseProgress(parsed, courseId)) {
      return createEmptyCourseProgress(courseId);
    }
    return parsed;
  } catch {
    // localStorage indisponível ou dados corrompidos: começa vazio, só em memória.
    return createEmptyCourseProgress(courseId);
  }
}

export function writeCourseProgress(courseId: string, progress: CourseProgress): void {
  try {
    window.localStorage.setItem(progressStorageKey(courseId), JSON.stringify(progress));
  } catch {
    // Sem localStorage disponível: o progresso continua válido apenas na sessão atual.
  }
  try {
    window.dispatchEvent(new CustomEvent(PROGRESS_CHANGED_EVENT, { detail: { courseId } }));
  } catch {
    // Ambientes sem CustomEvent (muito improvável em navegadores modernos): sem atualização ao vivo, sem quebrar nada.
  }
}
