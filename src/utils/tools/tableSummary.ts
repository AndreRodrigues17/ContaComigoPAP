/**
 * Resumo das tabelas dos simuladores (igual em todas as ferramentas):
 * até um certo nº de linhas mostra tudo; acima disso, mostra a primeira,
 * a última e as do meio a intervalos redondos (ex.: anos 5, 10, 15), sem
 * passar de `maxRows` — para a tabela não ocupar vários ecrãs no telemóvel.
 */

type SummaryOptions = {
  /** Até este nº de linhas a tabela mostra todas. */
  fullMax: number;
  /** Intervalos possíveis entre linhas do meio, do mais pequeno para o maior. */
  steps: number[];
  /** Nº máximo de linhas do resumo. */
  maxRows: number;
};

/** Para tabelas por ano: todas até 10 anos; acima, de 2 em 2, 5 em 5, 10 em 10… */
export const YEAR_SUMMARY: SummaryOptions = { fullMax: 10, steps: [2, 5, 10, 20, 25, 50], maxRows: 8 };

/** Para tabelas por mês: todos até 12 meses; acima, de 3 em 3, 6 em 6, 12 em 12… */
export const MONTH_SUMMARY: SummaryOptions = { fullMax: 12, steps: [2, 3, 6, 12, 24, 60, 120, 240], maxRows: 8 };

export function summarizeRows<T>(
  rows: T[],
  getPeriod: (row: T) => number,
  options: SummaryOptions,
): { rows: T[]; isSummary: boolean } {
  if (rows.length <= options.fullMax) return { rows, isSummary: false };
  const lastIndex = rows.length - 1;
  for (const step of options.steps) {
    const picked = rows.filter((row, index) => index === 0 || index === lastIndex || getPeriod(row) % step === 0);
    if (picked.length <= options.maxRows) return { rows: picked, isSummary: true };
  }
  return { rows: [rows[0] as T, rows[lastIndex] as T], isSummary: true };
}
