/**
 * Utilitários de formatação de valores monetários em euros (Fase 2).
 * Os valores são guardados sempre em cêntimos (números inteiros) para
 * evitar problemas de arredondamento com vírgula flutuante.
 */

/** Formata cêntimos como texto em euros no formato português (ex.: 1050 -> "10,50 €"). */
export function formatCents(cents: number): string {
  const euros = cents / 100;
  // useGrouping: "always" força o separador de milhares também nos números
  // de 4 dígitos (o padrão do pt-PT escreve 1200 sem espaço; em tabelas e
  // valores lado a lado, "1 200,00" lê-se melhor e é o formato usado pela
  // ferramenta de juros, que compara colunas de valores acumulados).
  const formattedNumber = euros.toLocaleString("pt-PT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: "always",
  });
  // `toLocaleString` separa os milhares com espaço insecável (\u00A0), o que
  // é correto tipograficamente mas impede *qualquer* quebra de linha dentro
  // de números muito grandes (ex.: 14 233 502,53 numa caixa estreita),
  // fazendo o texto transbordar. Trocamos esses espaços por espaços normais
  // (quebráveis só entre grupos de milhares, nunca a meio de um dígito) e
  // deixamos só um espaço insecável antes do símbolo, para o "€" nunca
  // ficar pendurado sozinho numa linha.
  const numberWithBreakableGroups = formattedNumber.replace(/\u00A0/g, " ");
  return `${numberWithBreakableGroups}\u00A0€`;
}

/** Formata um valor em cêntimos que representa uma moeda ou nota (ex.: 100 -> "1 €", 50 -> "50 cêntimos"). */
export function formatDenomination(cents: number): string {
  if (cents >= 100) {
    return formatCents(cents);
  }
  return `${cents} cêntimo${cents === 1 ? "" : "s"}`;
}

/**
 * Calcula o preço final (em cêntimos) depois de aplicar um desconto em
 * percentagem, arredondando ao cêntimo mais próximo.
 */
export function applyDiscount(originalPriceCents: number, discountPercent: number): number {
  return Math.round(originalPriceCents * (1 - discountPercent / 100));
}

/**
 * Faz o parsing de um valor introduzido pelo utilizador (com vírgula ou
 * ponto decimal) para cêntimos. Devolve `null` se o valor não for um
 * número válido, negativo, vazio, ou (quando `maxCents` for indicado —
 * usado pelos simuladores da Fase 7 para apanhar "valores enormes")
 * exceder esse limite.
 */
export function parseEurosToCents(rawValue: string, maxCents?: number): number | null {
  const trimmed = rawValue.trim();
  if (trimmed === "") return null;

  const normalized = trimmed.replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  const value = Number.parseFloat(normalized);
  if (Number.isNaN(value) || value < 0) return null;

  const cents = Math.round(value * 100);
  if (maxCents !== undefined && cents > maxCents) return null;

  return cents;
}

/**
 * Faz o parsing de um número inteiro positivo introduzido pelo utilizador
 * (só dígitos, sem vírgula nem ponto) — usado nos simuladores (Fase 7) para
 * prazos em anos ou meses. Devolve `null` se vazio, não numérico, zero,
 * negativo ou acima de `maxValue` (para apanhar prazos irrealistas).
 */
export function parsePositiveInteger(rawValue: string, maxValue: number): number | null {
  const trimmed = rawValue.trim();
  if (trimmed === "") return null;
  if (!/^\d+$/.test(trimmed)) return null;

  const value = Number.parseInt(trimmed, 10);
  if (Number.isNaN(value) || value <= 0 || value > maxValue) return null;

  return value;
}

/**
 * Formata uma percentagem no formato português (ex.: 2.5 -> "2,5 %").
 * Aceita até uma casa decimal, sem arredondamentos indevidos para os
 * valores redondos usados no conteúdo (ex.: 10, 20, 50).
 */
export function formatPercent(percent: number): string {
  const rounded = Math.round(percent * 10) / 10;
  // Espaço insecável antes do "%", pela mesma razão que em `formatCents`.
  return `${rounded.toLocaleString("pt-PT", { maximumFractionDigits: 1 })}\u00A0%`;
}

/**
 * Faz o parsing de uma percentagem introduzida pelo utilizador (vírgula ou
 * ponto, duas casas decimais no máximo). Devolve `null` se inválida, negativa,
 * vazia ou "gigante" (> 1000 %, para apanhar erros de digitação).
 */
export function parsePercent(rawValue: string): number | null {
  const trimmed = rawValue.trim();
  if (trimmed === "") return null;

  const normalized = trimmed.replace(",", ".");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;

  const value = Number.parseFloat(normalized);
  if (Number.isNaN(value) || value < 0 || value > 1000) return null;

  return value;
}
