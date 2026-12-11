/**
 * Motor de correspondência do Assistente (Fase 11) — funções puras.
 *
 * Sem I/O, sem React, sem bibliotecas externas: dado o texto de uma
 * pergunta e a base de FAQ, devolve entradas ordenadas por afinidade.
 * Todo o texto é tratado como texto simples (nunca HTML).
 *
 * ## Algoritmo
 *
 * 1. `normalizeText`: minúsculas, sem acentos/diacríticos, só letras,
 *    números e espaços.
 * 2. `tokenize`: divide em palavras e remove stopwords portuguesas
 *    ("o", "de", "que", ...) — palavras sem valor discriminante.
 * 3. `stem`: truncagem a 4 caracteres (palavras > 4 letras). É uma
 *    escolha deliberada: junta famílias sem dicionário morfológico —
 *    "juro"/"juros", "poupar"/"poupança", "crédito"/"créditos",
 *    "renda"/"rendimento", "seguro"/"segurança" — e, num domínio
 *    fechado como este FAQ, as colisões raras ("composto"/"compra")
 *    são resolvidas pelos outros sinais. Tokens ≤ 4 ficam intactos.
 * 4. `scoreEntry` combina três sinais normalizados a 0–1:
 *      - quase-exato (peso 0.60): sobreposição de stems (nas duas
 *        direções) entre a pergunta e a pergunta principal + variações;
 *        bónus forte se a pergunta normalizada for igual (ou estiver
 *        contida) numa das frases da entrada;
 *      - keywords (peso 0.25): stems da pergunta que calham nas
 *        palavras-chave da entrada — robusto em perguntas curtas;
 *      - tokens (peso 0.15): sobreposição geral de stems com o texto
 *        completo da entrada — cobre o vocabulário da resposta.
 * 5. `findBestMatches`: pontua todas, ordena por score decrescente
 *    (desempate: ordem da base) e devolve as melhores acima do limiar
 *    de sugestão.
 * 6. `buildAssistantReply` aplica os limiares documentados:
 *      - score > HIGH_THRESHOLD (0.60): resposta direta + até 2
 *        sugestões "talvez também te interesse";
 *      - LOW_THRESHOLD (0.30) < score ≤ HIGH: resposta provável +
 *        sugestões alternativas (o utilizador confirma o rumo);
 *      - score ≤ LOW: sem resposta — aviso honesto + até 3 sugestões
 *        próximas.
 * 7. `isAdviceRequest`: deteta pedidos de aconselhamento pessoal ("devo
 *    investir?", "onde aplicar o meu dinheiro?") por frases-chave
 *    normalizadas — a resposta é sempre a mensagem fixa educativa.
 */

import type { AssistantReply, FaqEntry, MatchResult } from "../../types";

/** Tokens com ≤ este comprimento ficam intactos; maiores truncam a 4. */
const MIN_STEM_LEN = 4;

/**
 * Limiar superior: acima dele a resposta é considerada certa.
 * Documentado no relatório da fase; alterar aqui altera o comportamento
 * global do assistente de forma intencional e auditável.
 */
export const HIGH_THRESHOLD = 0.6;

/**
 * Limiar inferior: abaixo dele o assistente admite que não sabe.
 * Entre LOW e HIGH responde como "resposta provável" com alternativas.
 */
export const LOW_THRESHOLD = 0.3;

/** Máximo de sugestões "talvez também te interesse". */
const MAX_ALSO_SUGGESTIONS = 2;
/** Máximo de sugestões quando não há resposta. */
const MAX_NO_ANSWER_SUGGESTIONS = 3;
/** Score mínimo para uma entrada ser oferecida como sugestão. */
const SUGGESTION_MIN_SCORE = 0.15;

/** Stopwords portuguesas comuns (sem acentos, já normalizadas). */
const STOPWORDS = new Set([
  "a", "as", "o", "os", "um", "uma", "uns", "umas", "de", "do", "da",
  "dos", "das", "em", "no", "na", "nos", "nas", "por", "pelo", "pela",
  "para", "com", "sem", "sob", "sobre", "que", "qual", "quais", "quando",
  "onde", "quem", "como", "porque", "quanto", "quantos", "quantas",
  "e", "ou", "mas", "se", "ja", "ainda", "muito", "muita", "mais",
  "menos", "eu", "tu", "ele", "ela", "voce", "voces", "meu", "minha",
  "meus", "minhas", "teu", "tua", "seu", "sua", "sao", "era", "ser",
  "esta", "estao", "faz", "fazer", "ha", "havia", "tem", "ter", "pode",
  "podem", "devo", "devemos", "diz", "dizer", "me", "te", "lhe", "lhes",
  "ao", "aos", "aquilo", "isso", "isto", "aquele", "aquela", "aqui",
  "la", "ai", "tipo", "coisa", "coisas", "bem", "tambem",
]);

/** Frases (normalizadas) que marcam um pedido de aconselhamento pessoal. */
const ADVICE_PHRASES = [
  "aconselhamento", "aconselha", "aconselhas", "aconselho",
  "conselho", "conselhos", "recomendas", "recomendacao", "recomendacoes",
  "onde investir", "onde aplicar", "onde meto o dinheiro", "onde ponho o dinheiro",
  "devo investir", "devo comprar", "devo pedir credito", "devo pedir emprestado",
  "quanto investir", "quanto devo investir", "devo contratar",
  "criptomoedas", "cripto", "bitcoin", "bolsa agora", "acoes comprar",
  "melhor banco", "melhor investimento", "devo mudar de banco",
  "investir o meu dinheiro", "aplicar as minhas poupancas",
  "o que devo fazer com o dinheiro", "o que faco com o meu dinheiro",
];

/**
 * Normaliza texto para comparação: minúsculas, sem acentos/diacríticos,
 * com separadores reduzidos a um espaço. Não lança erros: entrada vazia
 * ou "estranha" devolve string vazia ou sem palavras úteis.
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove diacríticos
    .replace(/[^a-z0-9\s]/g, " ") // símbolos → espaço
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Stem por truncagem a 4 caracteres: junta "juro"/"juros",
 * "poupar"/"poupanca", "credito"/"creditos" sem dicionário morfológico.
 * Determinística e sem efeitos secundários.
 */
export function stem(token: string): string {
  if (token.length <= MIN_STEM_LEN) return token;
  return token.slice(0, MIN_STEM_LEN);
}

/** Tokeniza: normaliza, divide e remove stopwords. */
export function tokenize(text: string): string[] {
  const normalized = normalizeText(text);
  if (!normalized) return [];
  return normalized
    .split(" ")
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

/** Conjunto de stems únicos de um texto. */
function stemSet(text: string): Set<string> {
  return new Set(tokenize(text).map(stem));
}

/** Proporção de stems de `query` presentes em `target`. */
function stemOverlap(query: Set<string>, target: Set<string>): number {
  if (query.size === 0 || target.size === 0) return 0;
  let hits = 0;
  for (const s of query) if (target.has(s)) hits++;
  return hits / query.size;
}

/** Frases de comparação quase-exata de uma entrada (pergunta + variações). */
function entryPhrases(entry: FaqEntry): string[] {
  return [entry.question, ...entry.variations].map(normalizeText);
}

/** Bónus se a pergunta normalizada é igual a (ou contém) uma frase da entrada. */
function containmentBonus(queryNormalized: string, phrases: string[]): number {
  const q = ` ${queryNormalized} `;
  for (const p of phrases) {
    if (p.length < 4) continue;
    const padded = ` ${p} `;
    if (q === padded || q.includes(padded) || padded.includes(q)) return 1;
  }
  return 0;
}

/**
 * Deteta pedidos de aconselhamento pessoal, que recebem sempre a
 * mensagem fixa educativa (nunca uma recomendação).
 */
export function isAdviceRequest(question: string): boolean {
  const normalized = normalizeText(question);
  if (!normalized) return false;
  const padded = ` ${normalized} `;
  return ADVICE_PHRASES.some((p) => padded.includes(` ${p} `) || padded.includes(` ${p}`));
}

/**
 * Pontua uma entrada (0–1) contra a pergunta. Pesos: quase-exato 0.60,
 * keywords 0.25, tokens 0.15 — detalhados no cabeçalho. Pura e
 * determinística.
 */
export function scoreEntry(question: string, entry: FaqEntry): number {
  const queryStems = stemSet(question);
  if (queryStems.size === 0) return 0;

  const queryNormalized = normalizeText(question);

  // 1) Sinal quase-exato: sobreposição nas duas direções (uma entrada
  //    com frase longa não é punida por ter mais stems que a pergunta).
  const phrases = entryPhrases(entry);
  let bestForward = 0;
  let bestReverse = 0;
  for (const p of phrases) {
    const ps = stemSet(p);
    bestForward = Math.max(bestForward, stemOverlap(queryStems, ps));
    bestReverse = Math.max(bestReverse, stemOverlap(ps, queryStems));
  }
  const base = Math.max(bestForward, bestReverse * 0.85);
  const exact = base * 0.65 + containmentBonus(queryNormalized, phrases) * 0.35;

  // 2) Sinal de keywords.
  const keywordStems = new Set(
    entry.keywords.map((k) => stem(normalizeText(k))).filter(Boolean),
  );
  const keywordHits = stemOverlap(queryStems, keywordStems);

  // 3) Sinal de tokens: pergunta contra o texto todo da entrada.
  const fullText = `${entry.question} ${entry.variations.join(" ")} ${entry.keywords.join(" ")} ${entry.answer}`;
  const tokenScore = stemOverlap(queryStems, stemSet(fullText));

  const score = exact * 0.6 + keywordHits * 0.25 + tokenScore * 0.15;
  // Arredonda a 3 casas para estabilidade (evita 0.6000000000000001).
  return Math.round(Math.min(1, score) * 1000) / 1000;
}

/**
 * Devolve até `limit` entradas com score acima do limiar de sugestão,
 * ordenadas por score decrescente (desempate: ordem da base, para
 * resultado estável). O índice de ordenação nunca sai daqui —
 * `MatchResult` só expõe `entry` e `score`.
 */
export function findBestMatches(
  question: string,
  entries: FaqEntry[],
  limit = 5,
  minScore = SUGGESTION_MIN_SCORE,
): MatchResult[] {
  const scored = entries
    .map((entry, index) => ({ entry, index, score: scoreEntry(question, entry) }))
    .filter((m) => m.score >= minScore)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, limit);
  return scored.map(({ entry, score }) => ({ entry, score }));
}

/**
 * Constrói a resposta do assistente aplicando os limiares documentados
 * (HIGH/LOW). Pura: nada aqui toca em estado, DOM ou storage.
 */
export function buildAssistantReply(
  question: string,
  entries: FaqEntry[],
): AssistantReply {
  const matches = findBestMatches(question, entries, 6);
  const best = matches[0];

  if (!best || best.score <= LOW_THRESHOLD) {
    return {
      kind: "no-answer",
      suggestions: matches.slice(0, MAX_NO_ANSWER_SUGGESTIONS),
    };
  }

  // Resposta (certa acima de HIGH, provável entre LOW e HIGH) com até 2
  // sugestões próximas — a apresentação distingue os dois casos.
  const also = matches
    .slice(1)
    .filter((m) => m.score > LOW_THRESHOLD)
    .slice(0, MAX_ALSO_SUGGESTIONS);
  return { kind: "answer", entry: best.entry, also };
}
