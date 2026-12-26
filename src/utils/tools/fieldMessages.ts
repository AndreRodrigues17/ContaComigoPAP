import type { ParseProblem } from "../money";

/**
 * Mensagens de erro dos campos dos simuladores, uma por tipo de problema,
 * para o utilizador perceber o que corrigir (em vez de uma mensagem igual
 * para tudo). Partilhadas pelas 7 ferramentas.
 */

/** Valor em euros. `what` completa "Escreve …" (ex.: "o capital"); `example` sem casas decimais (ex.: "1000"). */
export function euroMessage(problem: ParseProblem, what: string, example: string): string {
  switch (problem) {
    case "empty":
      return `Escreve ${what}, por exemplo ${example} ou ${example},00.`;
    case "negative":
      return "O valor não pode ser negativo.";
    case "thousands":
      return "Escreve o valor sem espaços nem pontos, por exemplo 3000 em vez de 3 000.";
    case "decimals":
      return `Usa no máximo duas casas decimais, por exemplo ${example},50.`;
    case "zero":
      return "O valor tem de ser maior do que zero.";
    case "too-big":
      return "O valor máximo é 100 000 000 €. Confirma se não escreveste zeros a mais.";
    case "not-number":
      return `Escreve só números, por exemplo ${example} ou ${example},00.`;
  }
}

/** Percentagem (taxa). `max` é o limite aceite (ex.: 1000). */
export function percentMessage(problem: ParseProblem, what: string, example: string, max: number): string {
  switch (problem) {
    case "empty":
      return `Escreve ${what}, por exemplo ${example} ou ${example},5.`;
    case "negative":
      return "A taxa não pode ser negativa.";
    case "decimals":
      return `Usa no máximo duas casas decimais, por exemplo ${example},25.`;
    case "too-big":
      return `A taxa máxima é ${max} %. Confirma se não escreveste zeros a mais.`;
    case "zero":
    case "thousands":
    case "not-number":
      return `Escreve só números, por exemplo ${example} ou ${example},5.`;
  }
}

/**
 * Número inteiro de anos ou meses. `unit` no plural ("anos", "meses");
 * `maxLabel` diz o máximo por extenso (ex.: "100 anos", "1200 meses (100 anos)").
 */
export function wholeNumberMessage(
  problem: ParseProblem,
  unit: string,
  example: string,
  max: number,
  maxLabel: string,
): string {
  switch (problem) {
    case "empty":
      return `Escreve o número de ${unit}, entre 1 e ${max}.`;
    case "decimals":
      return `Escreve um número de ${unit} inteiro, sem vírgula, por exemplo ${example}.`;
    case "too-big":
      return `O prazo máximo é ${maxLabel}.`;
    case "zero":
    case "negative":
      return `O prazo tem de ser de pelo menos 1 ${unit === "meses" ? "mês" : "ano"}.`;
    case "thousands":
    case "not-number":
      return `Escreve só números, por exemplo ${example}.`;
  }
}

/**
 * Limite para qualquer resultado mostrado (10 biliões de euros). Acima
 * disto os números deixam de ser exatos no computador e não cabem no ecrã.
 */
export const MAX_RESULT_CENTS = 1_000_000_000_000_000;

export const RESULT_TOO_BIG_MESSAGE =
  "Com estes valores o resultado passa de 10 biliões de euros e não dá para mostrar. Experimenta uma taxa ou um prazo menores.";
