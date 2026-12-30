/**
 * Encontra a pergunta conhecida mais parecida com a que foi escrita, mesmo com
 * muitos erros. Cada palavra é primeiro escrita "pelo som" ("poupança" e
 * "poupansa" ficam iguais) e depois partida em bocados de três letras: duas
 * palavras mal escritas continuam a ter muitos bocados em comum.
 */
import { getFullWords, normalizeText } from "./words";

// As mesmas palavras repetem-se em milhares de perguntas: cada uma só é convertida uma vez.
const spokenWords = new Map<string, string>();

/** Uma palavra já sem acentos, escrita como se diz. */
export function writeAsSpoken(word: string): string {
  const known = spokenWords.get(word);
  if (known !== undefined) return known;
  const spoken = word
    .replace(/ph/g, "f")
    .replace(/ch/g, "x")
    .replace(/([nl])h/g, "$1i")
    .replace(/h/g, "")
    .replace(/qu(?=[ei])|q|c(?![ei])/g, "k")
    .replace(/ss|c|z/g, "s")
    .replace(/g(?=[ei])/g, "j")
    .replace(/gu(?=[ei])/g, "g")
    .replace(/y/g, "i")
    .replace(/w/g, "v")
    .replace(/(.)\1+/g, "$1")
    .replace(/^e(?=s[kpt])/, "")
    .replace(/^[ei](?=[mn])/, "i")
    .replace(/m(?=[^aeioupb]|$)/g, "n")
    .replace(/u/g, "o");
  spokenWords.set(word, spoken);
  return spoken;
}

/** Bocados de três letras de cada palavra. */
function getPieces(words: string[]): Map<string, number> {
  const pieces = new Map<string, number>();
  for (const word of words) {
    const padded = ` ${word} `;
    for (let start = 0; start + 3 <= padded.length; start += 1) {
      const piece = padded.slice(start, start + 3);
      pieces.set(piece, (pieces.get(piece) ?? 0) + 1);
    }
  }
  return pieces;
}

/** Todas as palavras, escritas pelo som. */
function writeAllAsSpoken(text: string): string[] {
  return normalizeText(text).split(" ").map(writeAsSpoken).filter((word) => word !== "");
}

/** As palavras com significado, escritas pelo som. Se não houver nenhuma, todas. */
function getSpokenWords(text: string): string[] {
  const full = getFullWords(text);
  return (full.length > 0 ? full : normalizeText(text).split(" ")).map(writeAsSpoken).filter((word) => word !== "");
}

/** De 0 a 1: quanto duas palavras se parecem, pelos bocados que têm em comum. */
export function compareWords(a: string, b: string): number {
  if (a === b) return 1;
  const piecesA = getPieces([a]);
  const piecesB = getPieces([b]);
  let common = 0;
  for (const piece of piecesA.keys()) if (piecesB.has(piece)) common += 1;
  return (2 * common) / (piecesA.size + piecesB.size);
}

/** De 0 a 1: quanto a pergunta se parece, e que parte das palavras dela tem par. */
export type Likeness = { similarity: number; matched: number };
export type SimilarQuestions<Target> = (question: string) => Map<Target, Likeness>;

/** Abaixo disto, duas palavras são diferentes, e não a mesma mal escrita. */
const SAME_WORD = 0.5;
/** Quantos textos, dos mais parecidos, são comparados palavra a palavra. */
const MAX_COMPARED = 12;

/**
 * Prepara as perguntas conhecidas. O resultado diz, para cada texto do site,
 * de 0 a 1 quanto a pergunta se parece com a mais próxima das que o têm como
 * resposta. Os bocados e as palavras raras contam mais do que os comuns. As
 * palavras sem par denunciam outro assunto: "capital de França" não é "capital".
 */
export function prepareQuestions<Target extends { text: string }>(
  known: Array<{ question: string; target: Target }>,
): SimilarQuestions<Target> {
  const spoken = known.map(({ question }) => getSpokenWords(question));
  const pieces = known.map(({ question }) => getPieces(writeAllAsSpoken(question)));
  const totals = new Map<string, number>();
  const wordTotals = new Map<string, number>();
  for (const own of pieces) for (const piece of own.keys()) totals.set(piece, (totals.get(piece) ?? 0) + 1);
  for (const own of spoken) for (const word of new Set(own)) wordTotals.set(word, (wordTotals.get(word) ?? 0) + 1);
  const rarity = new Map<string, number>();
  for (const [piece, total] of totals) rarity.set(piece, Math.log(1 + known.length / (total + 0.5)));
  const newPiece = Math.log(1 + known.length / 0.5);
  const weigh = (piece: string, times: number): number => Math.sqrt(times) * (rarity.get(piece) ?? newPiece);
  const measure = (own: Map<string, number>): number =>
    Math.sqrt([...own].reduce((sum, [piece, times]) => sum + weigh(piece, times) ** 2, 0));

  const places = new Map<string, Array<[index: number, weight: number]>>();
  pieces.forEach((own, index) => {
    const size = measure(own);
    for (const [piece, times] of own) {
      const list = places.get(piece) ?? [];
      list.push([index, weigh(piece, times) / size]);
      places.set(piece, list);
    }
  });

  /** De 0 a 1: que parte das palavras escritas tem par na pergunta conhecida ou na resposta. */
  const matchWords = (asked: string[], index: number): number => {
    const others = [...new Set([...spoken[index], ...getSpokenWords(known[index].target.text)])];
    let total = 0;
    let found = 0;
    for (const word of new Set(asked)) {
      const weight = Math.log(1 + known.length / ((wordTotals.get(word) ?? 0) + 20));
      const closest = Math.max(...others.map((other) => compareWords(word, other)));
      total += weight;
      if (closest >= SAME_WORD) found += weight * Math.min(1, closest + 0.25);
    }
    return total === 0 ? 0 : found / total;
  };

  return (question) => {
    const asked = getSpokenWords(question);
    const own = getPieces(writeAllAsSpoken(question));
    const size = measure(own);
    const similarity = new Float64Array(known.length);
    for (const [piece, times] of own) {
      const weight = weigh(piece, times) / size;
      for (const [index, other] of places.get(piece) ?? []) similarity[index] += weight * other;
    }
    const best = new Map<Target, number>();
    similarity.forEach((value, index) => {
      const { target } = known[index];
      if (value > similarity[best.get(target) ?? -1] || (!best.has(target) && value > 0)) best.set(target, index);
    });
    return new Map(
      [...best]
        .sort(([, a], [, b]) => similarity[b] - similarity[a])
        .slice(0, MAX_COMPARED)
        .map(([target, index]): [Target, Likeness] => {
          const matched = matchWords(asked, index);
          return [target, { similarity: similarity[index], matched }];
        }),
    );
  };
}
