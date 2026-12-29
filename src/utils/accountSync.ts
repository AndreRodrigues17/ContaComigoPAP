/**
 * Progresso na conta (REQ0032). O resto do site lê e escreve sempre no
 * navegador; aqui envia-se o que mudou para o servidor, que o junta ao que já
 * lá estava e devolve tudo, e o navegador fica igual à conta.
 */
import type { CourseProgress, ModuleProgress } from "../types";
import { achievementDefinitions } from "../data/achievements";
import { coursePaths } from "../data/coursePaths";
import { tools } from "../data/tools";
import { clearAllAppData } from "./accountData";
import {
  ACHIEVEMENTS_CHANGED_EVENT,
  ACHIEVEMENTS_STORAGE_KEY,
  readUnlockedAchievements,
} from "./achievementsStorage";
import { ACTIVITY_DAYS_CHANGED_EVENT, ACTIVITY_DAYS_STORAGE_KEY, readActivityDays } from "./activityDays";
import { api, type ApiError, type LessonData, type ProgressData } from "./api";
import { PROGRESS_CHANGED_EVENT, progressStorageKey, readCourseProgress } from "./progressStorage";
import { markChanged, readSyncState, writeSyncState, type SyncState } from "./syncState";
import { TOOLS_USED_CHANGED_EVENT, TOOLS_USED_STORAGE_KEY, readToolsUsed } from "./toolsUsed";

/** Verdadeiro enquanto se copia a conta para o navegador: isso não é uma alteração da pessoa. */
let applying = false;

function isRecent(date: string | null): date is string {
  if (date === null) return false;
  const year = new Date(date).getUTCFullYear();
  return year >= 2000 && year < 2100;
}

/** Recusa dias que não existem, como "2026-02-31", que um ficheiro importado pode trazer. */
function isRealDay(day: string): boolean {
  const date = new Date(`${day}T00:00:00Z`);
  return isRecent(day) && !Number.isNaN(date.getTime()) && date.toISOString().startsWith(day);
}

/** Aulas de um percurso no formato do servidor. O que já não existe no site fica de fora. */
function buildLessons(pathId: string): LessonData[] {
  const saved = readCourseProgress(pathId).modules;
  const modules = coursePaths.find((path) => path.courseId === pathId)?.modules ?? [];
  return modules.flatMap((moduleItem) => {
    const progress = saved[moduleItem.id];
    if (progress === undefined) return [];
    const lesson: LessonData = {
      percursoId: pathId,
      aulaId: moduleItem.id,
      concluida: progress.completed,
      concluidaEm: isRecent(progress.completedAt) ? progress.completedAt : null,
      atividades: {},
      respostas: {},
    };
    for (const { activities, questions } of moduleItem.lessons) {
      for (const { id } of activities) {
        const done = progress.activitiesCompleted[id];
        if (done !== undefined) lesson.atividades[id] = done === true;
      }
      for (const { id } of questions) {
        const correct = progress.questionsCorrect[id];
        if (correct !== undefined) {
          lesson.respostas[id] = { certa: correct === true, erros: progress.questionErrors?.[id] ?? null };
        }
      }
    }
    return [lesson];
  });
}

function buildProgressData(changedPaths: string[]): ProgressData {
  const medalIds = new Set(achievementDefinitions.map((definition) => definition.id));
  const toolIds = new Set(tools.map((tool) => tool.id));
  return {
    aulas: changedPaths.flatMap(buildLessons),
    dias: readActivityDays().filter(isRealDay),
    simuladores: readToolsUsed().filter((id) => toolIds.has(id)),
    medalhas: readUnlockedAchievements()
      .filter((entry) => medalIds.has(entry.id))
      .map((entry) => ({
        id: entry.id,
        ganhaEm: isRecent(entry.unlockedAt) ? entry.unlockedAt : new Date().toISOString(),
      })),
  };
}

function toModuleProgress(lesson: LessonData): ModuleProgress {
  const answers = Object.entries(lesson.respostas);
  return {
    moduleId: lesson.aulaId,
    activitiesCompleted: lesson.atividades,
    questionsCorrect: Object.fromEntries(answers.map(([id, answer]) => [id, answer.certa])),
    questionErrors: Object.fromEntries(
      answers.flatMap(([id, answer]) => (answer.erros === null ? [] : [[id, answer.erros]])),
    ),
    completed: lesson.concluida,
    completedAt: lesson.concluidaEm,
  };
}

/** Substitui os dados do navegador pelos da conta e avisa o resto do site. */
function applyProgressData(data: ProgressData): void {
  const values = new Map<string, unknown>();
  for (const { courseId } of coursePaths) {
    const lessons = data.aulas.filter((lesson) => lesson.percursoId === courseId);
    const progress: CourseProgress = {
      courseId,
      modules: Object.fromEntries(lessons.map((lesson) => [lesson.aulaId, toModuleProgress(lesson)])),
    };
    values.set(progressStorageKey(courseId), lessons.length > 0 ? progress : null);
  }
  values.set(ACTIVITY_DAYS_STORAGE_KEY, data.dias);
  values.set(TOOLS_USED_STORAGE_KEY, data.simuladores);
  values.set(
    ACHIEVEMENTS_STORAGE_KEY,
    data.medalhas.map((medal) => ({ id: medal.id, unlockedAt: medal.ganhaEm })),
  );
  for (const [key, value] of values) {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  }

  // Só depois de estar tudo escrito, e as medalhas primeiro: assim as que já
  // estavam na conta não voltam a ser anunciadas como novas.
  applying = true;
  for (const eventName of [
    ACHIEVEMENTS_CHANGED_EVENT,
    ACTIVITY_DAYS_CHANGED_EVENT,
    TOOLS_USED_CHANGED_EVENT,
    PROGRESS_CHANGED_EVENT,
  ]) {
    window.dispatchEvent(new CustomEvent(eventName));
  }
  applying = false;
}

/**
 * Passa os dados deste navegador para a conta que acabou de entrar. O que foi
 * feito sem conta junta-se a ela; o que é de outra conta é apagado daqui.
 */
export function claimLocalData(owner: string): void {
  const state = readSyncState();
  if (state?.owner === owner) {
    if (state.expired) writeSyncState({ ...state, expired: false });
    return;
  }
  if (state !== null && state.owner !== null) clearAllAppData();
  const pathsWithData = coursePaths
    .map((path) => path.courseId)
    .filter((pathId) => Object.keys(readCourseProgress(pathId).modules).length > 0);
  writeSyncState({ owner, pending: true, changedPaths: pathsWithData });
}

async function push(state: SyncState, owner: string, keepalive: boolean): Promise<ApiError | null> {
  const result = await api.syncProgress(
    { nomeUtilizador: owner, reiniciar: state.resetPaths, ...buildProgressData(state.changedPaths) },
    keepalive,
  );
  if (!result.ok) return result.error;

  const current = readSyncState();
  // Entretanto a pessoa saiu: a resposta já não interessa.
  if (current === null || current.owner !== owner) return null;
  // Mudou alguma coisa durante o envio: envia outra vez, para não a apagar.
  if (current.revision !== state.revision) return push(current, owner, keepalive);
  try {
    applyProgressData(result.data);
  } catch {
    // Armazenamento cheio: os dados estão na conta, e o navegador fica como estava.
  }
  writeSyncState({ owner, revision: current.revision });
  return null;
}

let queue: Promise<ApiError | null> = Promise.resolve(null);

/** Envia as alterações e recebe tudo o que está na conta. Um envio de cada vez. */
export function syncNow(keepalive = false): Promise<ApiError | null> {
  queue = queue.then(() => {
    const state = readSyncState();
    return state === null || state.owner === null ? null : push(state, state.owner, keepalive);
  });
  return queue;
}

/** Chama `onChange` sempre que a pessoa faz algo que tem de ir para a conta. */
export function watchLocalChanges(onChange: () => void): () => void {
  const handleChange = (event: Event): void => {
    if (applying) return;
    const detail: unknown = event instanceof CustomEvent ? event.detail : null;
    const pathId =
      typeof detail === "object" && detail !== null && "courseId" in detail ? String(detail.courseId) : undefined;
    if (markChanged(pathId)) onChange();
  };
  const events = [
    PROGRESS_CHANGED_EVENT,
    ACHIEVEMENTS_CHANGED_EVENT,
    ACTIVITY_DAYS_CHANGED_EVENT,
    TOOLS_USED_CHANGED_EVENT,
  ];
  for (const name of events) window.addEventListener(name, handleChange);
  return () => {
    for (const name of events) window.removeEventListener(name, handleChange);
  };
}
