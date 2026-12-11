/**
 * Registo discreto da utilização dos simuladores (Fase 9).
 *
 * Guarda, em `contacomigo:tools-used`, os ids dos simuladores que o
 * utilizador já abriu — é só um registo local, sem alterar o comportamento
 * de nenhum simulador (nenhum deles lê esta chave; é usada apenas pelas
 * medalhas da página Conquistas). Segue o mesmo padrão defensivo de
 * `progressStorage.ts`.
 */
const TOOLS_USED_STORAGE_KEY = "contacomigo:tools-used";

/** Evento disparado sempre que o registo de simuladores utilizados muda. */
export const TOOLS_USED_CHANGED_EVENT = "contacomigo:tools-used-changed";

function isValidToolsUsed(value: unknown): value is string[] {
  return typeof value === "object" && value !== null && Object.values(value).every((entry) => typeof entry === "string");
}

/** Validador reutilizado pela validação de importação (accountData). */
export const isValidToolsUsedList = isValidToolsUsed;

/** Lê a lista de simuladores utilizados ([] se não houver/corrompida/indisponível). */
export function readToolsUsed(): string[] {
  try {
    const raw = window.localStorage.getItem(TOOLS_USED_STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return isValidToolsUsed(parsed) ? [...new Set(parsed)] : [];
  } catch {
    // localStorage indisponível ou dados corrompidos: registo vazio, só em memória.
    return [];
  }
}

/**
 * Junta simuladores de uma importação ao registo atual (união, sem
 * duplicados; o que já está registado mantém-se — uma medalha de
 * simulador utilizado nunca se perde numa importação).
 */
export function mergeToolsUsed(toolIds: string[]): void {
  for (const toolId of toolIds) {
    recordToolUse(toolId);
  }
}

/**
 * Regista a utilização de um simulador (idempotente: registar o mesmo id
 * duas vezes não muda nada) e avisa a aplicação para reavaliar as medalhas.
 */
export function recordToolUse(toolId: string): void {
  const current = readToolsUsed();
  if (current.includes(toolId)) return;
  try {
    window.localStorage.setItem(TOOLS_USED_STORAGE_KEY, JSON.stringify([...current, toolId]));
  } catch {
    // Sem localStorage disponível: o registo continua válido apenas na sessão atual.
  }
  try {
    window.dispatchEvent(new CustomEvent(TOOLS_USED_CHANGED_EVENT));
  } catch {
    // Ambientes sem CustomEvent (muito improvável): sem atualização ao vivo, sem quebrar nada.
  }
}
