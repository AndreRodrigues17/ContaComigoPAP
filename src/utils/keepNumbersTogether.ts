/** Espaço insecável: lê-se como um espaço normal, mas nunca muda de linha. */
const NBSP = "\u00A0";

/**
 * Impede que um valor se parta em duas linhas: junta os grupos de milhares
 * ("10 000") e o símbolo ou a unidade ao número ("500 €", "50 cêntimos"),
 * e os grupos de um número de telefone ("800 21 90 90").
 * Só muda a forma como o texto aparece no ecrã.
 */
export function keepNumbersTogether(text: string): string {
  return text
    .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
    .replace(/\b\d{3}(?: \d{2}){3}\b/g, (phone) => phone.replaceAll(" ", NBSP))
    .replace(/(\d) (?=€|%|(?:euros?|cêntimos?)(?!\p{L}))/gu, `$1${NBSP}`);
}

/** Aplica `keepNumbersTogether` a todos os textos de um objeto ou lista (ex.: uma aula inteira). */
export function keepNumbersTogetherDeep<T>(value: T): T {
  if (typeof value === "string") return keepNumbersTogether(value) as T;
  if (Array.isArray(value)) return value.map((item: unknown) => keepNumbersTogetherDeep(item)) as T;
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, keepNumbersTogetherDeep(item as unknown)]),
    ) as T;
  }
  return value;
}
