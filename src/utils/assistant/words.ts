/**
 * Como o assistente lê as palavras de uma pergunta: sem acentos nem
 * maiúsculas, sem palavras que não dizem o assunto ("o", "de", "que") e só
 * com a raiz das outras, para "poupar", "poupo" e "poupança" serem iguais.
 */

/** Palavras que não dizem de que assunto é a pergunta. */
const EMPTY_WORDS = new Set(
  (
    "a as o os um uma uns umas de do da dos das em no na nos nas num numa por pelo pela pelos pelas para pra com sem sobre " +
    "que qual quais quando onde quem como porque e ou mas se ja ainda muito muita mais menos eu tu ele ela eles elas voce " +
    "meu minha meus minhas teu tua teus tuas seu sua seus suas sao era ser foi esta estao estou faz fazer faco fazem ha tem " +
    "ter tenho temos pode posso podem podes devo me te lhe ao aos isso isto esse essa este aquele aquela aqui la ai tambem " +
    "bem entao so nao sim explica explicar explicas diz dizer dizes quero queria saber sabes significa quer favor ola " +
    "obrigado obrigada funciona funcionam coisa coisas algo alguem cada ate sera tipo poe poem por pq q oq vai vou gostava mim"
  ).split(" "),
);

/** Terminações retiradas para ficar a raiz, das mais compridas para as mais curtas. */
const ENDINGS = /(amento|imento|anca|acao|ados|idos|ado|ido|ada|ida|ando|endo|indo|ava|ar|er|ir|ei|ou|am|em|as|os|o|a|e|i)$/;

/** Minúsculas, sem acentos nem pontuação. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Raiz de uma palavra já sem acentos: "cartoes" e "cartao" → "cartao"; "poupança" → "poup". */
function getRoot(word: string): string {
  const singular = word.replace(/oes$/, "ao").replace(/(?<=..)s$/, "");
  const root = singular.replace(ENDINGS, "");
  return (root.length >= 4 ? root : singular).slice(0, 7);
}

/** As palavras com significado, inteiras, pela ordem em que aparecem. */
export function getFullWords(text: string): string[] {
  return normalizeText(text)
    .split(" ")
    .filter((word) => (word.length > 1 || /\d/.test(word)) && !EMPTY_WORDS.has(word));
}

/** O mesmo, só com as raízes. */
export function getWords(text: string): string[] {
  return getFullWords(text).map(getRoot);
}

/**
 * Verdadeiro se as palavras diferem só numa letra (a mais, a menos, trocada ou
 * fora de ordem). A última não conta: "França" e "franco" são palavras
 * diferentes, e não um erro.
 */
export function isOneTypoAway(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let start = 0;
  while (start < a.length && a[start] === b[start]) start += 1;
  let end = 0;
  while (end < Math.min(a.length, b.length) - start && a[a.length - 1 - end] === b[b.length - 1 - end]) end += 1;
  if (end === 0) return false;
  const middleA = a.slice(start, a.length - end);
  const middleB = b.slice(start, b.length - end);
  if (middleA.length <= 1 && middleB.length <= 1) return true;
  return middleA.length === 2 && middleB.length === 2 && middleA[0] === middleB[1] && middleA[1] === middleB[0];
}
