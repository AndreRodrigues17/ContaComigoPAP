/**
 * Dias em que a pessoa fez alguma coisa no site (responder, fazer uma
 * atividade, concluir uma aula ou abrir um simulador), para as medalhas de
 * dias seguidos. Guardados em `contacomigo:activity-days` como "AAAA-MM-DD",
 * no mesmo padrão defensivo de `toolsUsed.ts`.
 */
export const ACTIVITY_DAYS_STORAGE_KEY = "contacomigo:activity-days";

/** Evento disparado quando é registado um dia novo. */
export const ACTIVITY_DAYS_CHANGED_EVENT = "contacomigo:activity-days-changed";

const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;

// "en-CA" escreve as datas como AAAA-MM-DD. O dia é o de Portugal, tal como
// na tabela `dias_atividade` da base de dados.
const dayFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Lisbon",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Dia em Portugal de um dado momento, ou `null` se a data não for válida. */
export function toDay(date: Date): string | null {
  return Number.isNaN(date.getTime()) ? null : dayFormatter.format(date);
}

/** Número do dia desde 1970: dois dias seguidos diferem sempre de 1, mesmo quando muda a hora. */
function dayNumber(day: string): number {
  return Math.round(Date.parse(`${day}T00:00:00Z`) / DAY_MS);
}

/** Validador reutilizado pela validação de importação (accountData). */
export function isValidActivityDayList(value: unknown): value is string[] {
  return (
    Array.isArray(value) &&
    value.every((entry) => typeof entry === "string" && DAY_PATTERN.test(entry) && !Number.isNaN(dayNumber(entry)))
  );
}

/** Lê os dias registados ([] se não houver/corrompido/indisponível). */
export function readActivityDays(): string[] {
  try {
    const raw = window.localStorage.getItem(ACTIVITY_DAYS_STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return isValidActivityDayList(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Junta dias aos já registados, sem repetir nem apagar nenhum. */
export function mergeActivityDays(days: string[]): void {
  const current = readActivityDays();
  const next = [...new Set([...current, ...days])].sort();
  if (next.length === current.length) return;
  try {
    window.localStorage.setItem(ACTIVITY_DAYS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sem localStorage disponível: o dia não fica guardado.
  }
  window.dispatchEvent(new CustomEvent(ACTIVITY_DAYS_CHANGED_EVENT));
}

/** Regista que hoje houve atividade (repetir no mesmo dia não muda nada). */
export function recordActivityToday(): void {
  const today = toDay(new Date());
  if (today !== null) mergeActivityDays([today]);
}

export type ActivityStreak = {
  /** Dias seguidos até hoje (ou até ontem, se hoje ainda não fez nada). */
  current: number;
  /** A maior sequência de sempre. */
  longest: number;
};

/** Calcula as sequências de dias seguidos. Função pura: `today` vem de fora. */
export function computeStreak(days: string[], today: string): ActivityStreak {
  const numbers = [...new Set(days)].map(dayNumber).sort((a, b) => a - b);
  let longest = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of numbers) {
    run = previous !== null && day === previous + 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = day;
  }
  // No fim do ciclo, `run` é a sequência que acaba no último dia registado.
  const isAlive = previous !== null && dayNumber(today) - previous <= 1;
  return { current: isAlive ? run : 0, longest };
}
