/**
 * Pesquisa do assistente em tudo o que está escrito no site: cada pergunta
 * frequente, cada parágrafo e cada resumo das aulas é um texto onde procurar.
 *
 * Usa a fórmula BM25, a dos motores de busca: uma palavra rara ("inflação")
 * vale mais do que uma comum ("dinheiro"), e uma palavra num texto curto vale
 * mais do que num comprido. Corre no navegador, sem servidor nem modelo de IA.
 */
import knownQuestions from "../../data/assistant/questions.json";
import { coursePaths } from "../../data/coursePaths";
import { courses } from "../../data/courses";
import { FAQ_ENTRIES } from "../../data/faq";
import { getCourseSlug } from "../../data/routeSlugs";
import type { FaqEntry, Module } from "../../types";
import { prepareQuestions } from "./similar";
import type { SimilarQuestions } from "./similar";
import { getFullWords, getWords, isOneTypoAway, normalizeText } from "./words";

export type LessonPage = {
  module: Module;
  pathId: string;
  /** Ex.: "9.º ano". */
  pathTitle: string;
  /** Endereço da aula no site. */
  to: string;
};

/** Um texto que pode servir de resposta. */
export type Passage = { text: string } & ({ entry: FaqEntry; page?: undefined } | { page: LessonPage; entry?: undefined });

export type SearchResult = {
  passage: Passage;
  score: number;
  /** De 0 a 1: que parte do que foi perguntado aparece neste texto. */
  coverage: number;
  /** Verdadeiro se o texto é mesmo sobre o assunto, e não só uma menção de passagem. */
  onTopic: boolean;
  /** De 0 a 1: quanto a pergunta se parece com uma a que este texto responde. */
  similarity: number;
  /** De 0 a 1: que parte das palavras escritas tem par nessa pergunta ou neste texto. */
  matched: number;
};

type IndexedPassage = { passage: Passage; counts: Map<string, number>; length: number; defines: Set<string> };
type Index = {
  passages: IndexedPassage[];
  findSimilar: SimilarQuestions<Passage>;
  frequency: Map<string, number>;
  fullWords: Map<string, number>;
  averageLength: number;
};

/**
 * Formas do dia a dia de dizer o que o site escreve de outra maneira. Para
 * ensinar mais uma ao assistente, basta acrescentar uma linha.
 */
const SYNONYMS: Array<[RegExp, string]> = [
  [/\bval(e|er|ia) (cada vez )?menos\b|\b(tudo|precos?|coisas) .*(mais car[oa]s?|sub(iu|ir|iram|em|e))\b/, "inflação poder de compra"],
  [/\bnet\b/, "online internet"],
  [/\b(devolver|devolucao)\b/, "direitos comprar garantia"],
  [/\b(ordenado|vencimento)\b/, "salário"],
  [/\b(pedir|pedi|peco) dinheiro\b/, "crédito empréstimo"],
  [/\b(juntar|por de lado|guardar) (o |o meu )?dinheiro\b/, "poupar"],
  [/\b(enganar|enganaram|enganado|enganada|roubar|roubaram|golpe|esquema)\b/, "burla fraude fui burlado"],
  [/\bnao (consigo|consegue|conseguimos|conseguir) .*pagar\b|\bnao pag(o|ar|uei)\b/, "quando não se consegue pagar dívida"],
  [/\b(sms|mensagem|email) .*(premio|banco|codigo|link)\b/, "phishing burla"],
  [/\bcripto(moedas?)?\b|\bbitcoins?\b/, "criptoativos ganhos fáceis"],
  [/\bcontribuinte\b/, "NIF fatura"],
  [/\bconta .*\b(1[0-7]|[6-9]) anos\b|\b(1[0-7]|[6-9]) anos\b.* conta\b/, "conta jovem menores pais"],
  [/\bmultibanco\b/, "caixa automática cartão"],
];

const FAQ_BOOST = 1.2;
const OWN_PATH_BOOST = 1.15;
/** Para "o que é...", prefere um texto que o define; para "quanto...", um com números. */
const DEFINITION_BOOST = 1.5;
const NUMBER_BOOST = 1.25;
/** Quanto conta parecer-se com uma pergunta conhecida, face às palavras em comum com o texto (1). */
const SIMILARITY_WEIGHT = 3;

export const lessonPages: LessonPage[] = coursePaths.flatMap((path) =>
  path.modules.map((module) => ({
    module,
    pathId: path.courseId,
    pathTitle: courses.find((course) => course.id === path.courseId)?.title ?? "",
    to: `/percursos/${getCourseSlug(path.courseId)}/${module.id}`,
  })),
);

/** As palavras que um texto define: em "Um fiador é uma pessoa que...", é "fiador". */
function getDefinedWords(text: string): Set<string> {
  const defined = new Set<string>();
  for (const sentence of text.split(/(?<=[.!?:])\s+|\n/)) {
    const subject = /^(.{2,45}?) (é|são|serve|significa|chama-se)(?= )/.exec(sentence)?.[1];
    if (subject === undefined) continue;
    const words = getWords(subject);
    if (words.length <= 3) for (const word of words) defined.add(word);
  }
  return defined;
}

function buildIndex(): Index {
  const fullWords = new Map<string, number>();
  const passages: IndexedPassage[] = [];
  const known: Array<{ question: string; target: Passage }> = [];
  const questionsOf = knownQuestions as Record<string, string[] | undefined>;
  // O título conta três vezes: diz melhor do que o texto qual é o assunto.
  const add = (passage: Passage, title: string, extra = ""): void => {
    const words = getWords(`${title} ${title} ${title} ${extra} ${passage.text}`);
    for (const word of getFullWords(`${title} ${extra} ${passage.text}`)) {
      fullWords.set(word, (fullWords.get(word) ?? 0) + 1);
    }
    const counts = new Map<string, number>();
    for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
    passages.push({ passage, counts, length: words.length, defines: getDefinedWords(passage.text) });
  };

  for (const entry of FAQ_ENTRIES) {
    const passage: Passage = { text: entry.answer, entry };
    add(passage, entry.question, [...entry.variations, ...entry.keywords].join(" "));
    for (const question of [entry.question, ...entry.variations, ...(questionsOf[entry.id] ?? [])]) {
      known.push({ question, target: passage });
    }
  }
  for (const page of lessonPages) {
    const { title, lessons, summary } = page.module;
    const texts = lessons.flatMap((lesson) => lesson.content);
    if (summary.length > 0) texts.push(summary.join("\n"));
    texts.forEach((text, index) => {
      const passage: Passage = { text, page };
      add(passage, title);
      const id = `${page.to.replace("/percursos/", "")}#${index + 1}`;
      for (const question of questionsOf[id] ?? []) known.push({ question, target: passage });
    });
  }

  const frequency = new Map<string, number>();
  for (const { counts } of passages) {
    for (const word of counts.keys()) frequency.set(word, (frequency.get(word) ?? 0) + 1);
  }
  const averageLength = passages.reduce((sum, { length }) => sum + length, 0) / Math.max(1, passages.length);
  return { passages, findSimilar: prepareQuestions(known), frequency, fullWords, averageLength };
}

// Só é preparado quando se abre o assistente, para não atrasar o resto do site.
let cachedIndex: Index | null = null;
function getIndex(): Index {
  cachedIndex ??= buildIndex();
  return cachedIndex;
}

/** Prepara a pesquisa antes da primeira pergunta, para a resposta sair logo. */
export function prepareSearch(): void {
  getIndex();
}

/** Troca uma palavra que não existe no site pela mais usada que só difira numa letra. */
function fixTypo(word: string, { fullWords, frequency }: Index): string {
  if (word.length < 6 || fullWords.has(word) || getWords(word).some((root) => frequency.has(root))) return word;
  let best = word;
  for (const [known, total] of fullWords) {
    if (isOneTypoAway(word, known) && total > (fullWords.get(best) ?? 0)) best = known;
  }
  return best;
}

/** Os textos mais próximos da pergunta, do melhor para o pior. */
export function searchSite(question: string, pathId: string | null): SearchResult[] {
  const index = getIndex();
  const { passages, findSimilar, frequency, averageLength } = index;
  const normalized = normalizeText(question);
  // "Com 14 anos" diz a idade, e não o assunto.
  const withoutAge = normalized.replace(/\b(com|tenho) \d+ anos\b/g, " ");
  const asked = new Set(getFullWords(withoutAge).flatMap((word) => getWords(fixTypo(word, index))));
  const wantsDefinition = /^(o que (e|sao|significa)|define)\b/.test(normalized);
  const wantsNumber = /\b(quant[oa]s?|que percentagem|taxa)\b/.test(normalized);
  const extra = new Set(
    SYNONYMS.filter(([pattern]) => pattern.test(normalized)).flatMap(([, words]) => getWords(words)),
  );
  const rarity = (word: string): number => {
    const total = frequency.get(word) ?? 0;
    return Math.log(1 + (passages.length - total + 0.5) / (total + 0.5));
  };
  const askedTotal = [...asked].reduce((sum, word) => sum + rarity(word), 0);
  const extraTotal = [...extra].reduce((sum, word) => sum + rarity(word), 0);

  const similar = findSimilar(question);
  const results = passages.map(({ passage, counts, length, defines }) => {
    let score = 0;
    const found = (words: Set<string>): number => {
      let sum = 0;
      for (const word of words) {
        const times = counts.get(word);
        if (times === undefined) continue;
        sum += rarity(word);
        score += (rarity(word) * times * 2.2) / (times + 1.2 * (0.25 + (0.75 * length) / averageLength));
      }
      return sum;
    };
    const askedCoverage = askedTotal === 0 ? 0 : found(asked) / askedTotal;
    const extraCoverage = extraTotal === 0 ? 0 : found(extra) / extraTotal;
    if (passage.entry !== undefined) score *= FAQ_BOOST;
    if (pathId !== null && passage.page?.pathId === pathId) score *= OWN_PATH_BOOST;
    if (wantsDefinition && asked.size > 0 && [...asked].every((word) => defines.has(word))) score *= DEFINITION_BOOST;
    if (wantsNumber && /\d/.test(passage.text)) score *= NUMBER_BOOST;
    // O título conta três vezes: com uma só, a palavra aparece apenas de passagem.
    const onTopic = extraCoverage > 0 || [...asked].some((word) => (counts.get(word) ?? 0) >= 2 || defines.has(word));
    const coverage = Math.max(askedCoverage, extraCoverage);
    const likeness = similar.get(passage) ?? { similarity: 0, matched: 0 };
    return { passage, score, onTopic, coverage, ...likeness };
  });
  const highest = Math.max(1, ...results.map(({ score }) => score));
  return results
    .map((result) => ({ ...result, score: result.score / highest + SIMILARITY_WEIGHT * result.similarity }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);
}
