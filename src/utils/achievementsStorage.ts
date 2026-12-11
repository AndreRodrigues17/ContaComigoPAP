/**
 * Leitura/escrita das medalhas desbloqueadas e das datas de conclusão de
 * percursos em localStorage (Fase 9), seguindo o mesmo padrão defensivo de
 * `progressStorage.ts`: validação de forma, fallback em memória se o
 * localStorage estiver indisponível ou os dados corrompidos, e um evento
 * para atualização ao vivo dentro do mesmo separador.
 *
 * Chaves:
 * - `contacomigo:achievements` — lista de `UnlockedAchievement`.
 * - `contacomigo:path-completions` — mapa pathId → data (ISO) em que o
 *   percurso passou a concluído, só para percursos cujos módulos não
 *   guardaram `completedAt` (dados antigos); serve para a data do
 *   certificado sem alterar o modelo de progresso existente.
 *
 * Ambas as chaves têm o prefixo `contacomigo:`, pelo que "Apagar todos os
 * dados" (Fase 8) as remove também — confirmado nos testes da fase.
 */
import type { UnlockedAchievement } from "../types";

export const ACHIEVEMENTS_STORAGE_KEY = "contacomigo:achievements";
export const PATH_COMPLETIONS_STORAGE_KEY = "contacomigo:path-completions";

/** Evento disparado sempre que a lista de medalhas é escrita. */
export const ACHIEVEMENTS_CHANGED_EVENT = "contacomigo:achievements-changed";
/** Evento disparado sempre que as datas de conclusão são escritas. */
export const PATH_COMPLETIONS_CHANGED_EVENT = "contacomigo:path-completions-changed";

function isValidUnlockedAchievement(value: unknown): value is UnlockedAchievement {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return typeof candidate.id === "string" && typeof candidate.unlockedAt === "string";
}

/** Validador reutilizado pela validação de importação (accountData). */
export function isValidUnlockedAchievementList(value: unknown): value is UnlockedAchievement[] {
  return typeof value === "object" && value !== null && (value as unknown[]).every(isValidUnlockedAchievement);
}

function isValidPathCompletions(value: unknown): value is Record<string, string> {
  if (typeof value !== "object" || value === null) return false;
  return Object.values(value as Record<string, unknown>).every((entry) => typeof entry === "string");
}

function dispatchChangeEvent(eventName: string): void {
  try {
    window.dispatchEvent(new CustomEvent(eventName));
  } catch {
    // Ambientes sem CustomEvent (muito improvável): sem atualização ao vivo, sem quebrar nada.
  }
}

/** Lê as medalhas desbloqueadas ([] se não houver, se estiverem corrompidas ou se o localStorage estiver indisponível). */
export function readUnlockedAchievements(): UnlockedAchievement[] {
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return isValidUnlockedAchievementList(parsed) ? parsed : [];
  } catch {
    // localStorage indisponível ou dados corrompidos: lista vazia, só em memória.
    return [];
  }
}

/** Indica se, ao tentar ler as medalhas, o localStorage estava indisponível ou os dados corrompidos. */
export function detectAchievementsStorageIssue(): boolean {
  try {
    const raw = window.localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (raw === null) return false;
    const parsed: unknown = JSON.parse(raw);
    return !isValidUnlockedAchievementList(parsed);
  } catch {
    return true;
  }
}

/** Guarda a lista completa de medalhas desbloqueadas (e avisa a aplicação). */
export function writeUnlockedAchievements(unlocked: UnlockedAchievement[]): void {
  try {
    window.localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(unlocked));
  } catch {
    // Sem localStorage disponível: as medalhas continuam válidas apenas na sessão atual.
  }
  dispatchChangeEvent(ACHIEVEMENTS_CHANGED_EVENT);
}

/**
 * Junta medalhas (ex.: de uma importação) às já desbloqueadas: nunca
 * apaga as existentes ("uma medalha não se perde"), mantém a data mais
 * antiga quando o mesmo id já lá está e adiciona as novas.
 */
export function mergeUnlockedAchievements(achievements: UnlockedAchievement[]): void {
  if (achievements.length === 0) return;
  const byId = new Map(readUnlockedAchievements().map((entry) => [entry.id, entry]));
  for (const entry of achievements) {
    const existing = byId.get(entry.id);
    if (existing === undefined || entry.unlockedAt < existing.unlockedAt) {
      byId.set(entry.id, entry);
    }
  }
  writeUnlockedAchievements([...byId.values()]);
}

/** Lê o mapa de datas de conclusão por percurso ({} se não houver/corrompido/indisponível). */
export function readPathCompletionDates(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(PATH_COMPLETIONS_STORAGE_KEY);
    if (raw === null) return {};
    const parsed: unknown = JSON.parse(raw);
    return isValidPathCompletions(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

/** Guarda o mapa de datas de conclusão (e avisa a aplicação). */
export function writePathCompletionDates(dates: Record<string, string>): void {
  try {
    window.localStorage.setItem(PATH_COMPLETIONS_STORAGE_KEY, JSON.stringify(dates));
  } catch {
    // Sem localStorage: continua apenas em memória.
  }
  dispatchChangeEvent(PATH_COMPLETIONS_CHANGED_EVENT);
}
