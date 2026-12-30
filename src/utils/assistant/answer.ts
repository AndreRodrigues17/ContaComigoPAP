/**
 * O que o assistente responde. Não usa nenhum modelo de IA: reconhece o tipo
 * de mensagem (cumprimento, pedido de exemplo, pergunta...) por regras e, nas
 * perguntas, mostra o texto do site que melhor responde. Por isso nunca
 * inventa, e funciona sem servidor.
 *
 * Funções puras: nada aqui mexe na página nem no que está guardado.
 */
import { FAQ_ENTRIES } from "../../data/faq";
import type { ChatMessage } from "../../types";
import { lessonPages, searchSite } from "./search";
import type { LessonPage, SearchResult } from "./search";
import { expandShortForms, isAboutSite, isAboutSomethingElse } from "./topic";
import { getWords, normalizeText } from "./words";

export type Answer = Pick<ChatMessage, "text" | "link" | "suggestions" | "topic">;

/** Acima disto, o texto fala do que foi perguntado. */
const SURE_COVERAGE = 0.6;
/** Parte das palavras que uma sugestão tem de ter em comum com a pergunta. */
const CLOSE_COVERAGE = 0.4;
/** A partir daqui, é quase a mesma pergunta que uma das conhecidas, com palavras que batem certo. */
const SURE_SIMILARITY = 0.55;
const SURE_MATCH = 0.6;
/** O mesmo, quando a pergunta não tem nenhuma palavra do tema. */
const SURE_OTHER = 0.7;
/** Sem nenhuma palavra do tema, só responde se a pergunta for mesmo parecida com uma conhecida. */
const MIN_LIKENESS = 0.4;
/** Só uma mensagem curta ("e na poupança?") depende da pergunta anterior. */
const SHORT_MESSAGE = 3;
const MAX_SUGGESTIONS = 3;

const EXAMPLE = { id: "pedir-exemplo", question: "Dá-me um exemplo" };
const MORE = { id: "pedir-mais", question: "Explica melhor" };

const ADVICE_ANSWER =
  "Não dou conselhos sobre o que fazer com o teu dinheiro. Essa decisão é tua e depende da tua situação. Posso explicar-te o que são o risco, os juros, o orçamento ou a diversificação, para decidires com mais informação.";
const NO_ANSWER =
  "Não encontrei isso no ContaComigo. Tenta perguntar de outra maneira ou escolhe uma das sugestões.";
const OTHER_SUBJECT_ANSWER =
  "Isso já não é comigo. Só sei responder a perguntas sobre dinheiro e sobre o ContaComigo. Podes experimentar uma destas:";

/** Mensagens que não são perguntas. A mensagem inteira tem de ser feita destas expressões. */
const SMALL_TALK: Array<[RegExp, string]> = [
  [
    /^((ola+|oi+|ei|hey|hello|hi|boas|bom dia|boa tarde|boa noite|viva|tudo bem|tudo bom|como estas|como vais|assistente)( |$))+$/,
    "Olá! O que queres saber sobre dinheiro ou sobre o site?",
  ],
  [/^((muito|obrigad[oa]|obg|valeu|fixe|ok|okay|percebi|ja|entendi)( |$))+$/, "De nada! Se tiveres outra dúvida, pergunta."],
  [/^((adeus|xau|tchau|ate (logo|amanha|ja|breve)|bye)( |$))+$/, "Até à próxima!"],
  [
    /^(quem es( tu)?|como te chamas|o que (sabes|consegues) fazer|o que sabes|ajuda|ajuda me|podes ajudar me)$/,
    "Sou o assistente do ContaComigo. Procuro nas aulas e nas perguntas frequentes do site o que responde à tua pergunta. Também podes pedir-me um exemplo ou as aulas de um ano.",
  ],
  [
    /^(quantos anos tens|gostas de mim|tens (namorad[oa]|amigos|sentimentos|nome|familia)|es (um |uma )?(robo|robot|pessoa|humano|real|ia)|onde (moras|vives))$/,
    "Sou só um programa do site, por isso não tenho idade nem sentimentos. Mas sei responder a perguntas sobre dinheiro e sobre o ContaComigo.",
  ],
];

/** Sinais de que a pessoa precisa de ajuda a sério, e não de uma aula. */
const DISTRESS =
  /\b(suicidio|suicidar|matar me|quero morrer|quero desaparecer|batem me|bateram me|ameacam me|ameacaram me|estao a ameacar)\b/;
const DISTRESS_ANSWER =
  "Isso é importante, e não tens de resolver sozinho. Fala já com um adulto em quem confies. Se houver perigo agora, liga 112. A linha SOS Criança é o 116 111.";

const ADVICE =
  /\b(onde (devo )?(investir|aplicar)|onde (meto|ponho) o (meu )?dinheiro|(devo|deveria) (investir|comprar|contratar|pedir|mudar|vender|aplicar)|quanto (devo )?investir|melhor (banco|investimento|seguro|cartao|acao)|investir o meu dinheiro|o que (devo fazer|faco) com o( meu)? dinheiro|(que|quais) (acoes|criptomoedas) (devo )?comprar)\b/;

/** "Conselhos para poupar" tem resposta nas aulas; "um conselho sobre ações" não. */
const ASKS_TIPS = /\b(aconselh\w*|conselhos?|recomend\w*)\b/;
const SAFE_TIPS = /\b(poup\w*|orcamento|burlas?|seguranca|palavra passe)\b/;

const ASKS_EXAMPLE = /\bexemplos?\b/;
const ASKS_MORE =
  /^(e )?(explica( me)?( isso)?( la)?|explica( me)? (isso )?(melhor|outra vez|de outra (maneira|forma))|(diz|conta|quero saber)( me)? mais|mais|continua|nao (percebi|entendi|compreendi)( nada| bem)?|como assim|podes explicar( isso)?( melhor)?)$/;
/** "e na poupança?", "isso é mau?": só se percebem com a pergunta anterior. */
const CONTINUES = /^e \w|\b(isso|isto|disso|disto|nisso|nisto|esse|essa|desse|dessa|nesse|nessa)\b/;

function linkTo(page: LessonPage): NonNullable<ChatMessage["link"]> {
  return { label: `Aula: ${page.module.title} (${page.pathTitle})`, to: page.to };
}

function suggestFaq(results: SearchResult[], except: string | undefined, max: number): { id: string; question: string }[] {
  return results
    .flatMap(({ passage, coverage, similarity }) =>
      passage.entry !== undefined && passage.entry.id !== except && (coverage >= CLOSE_COVERAGE || similarity >= CLOSE_COVERAGE) ? [passage.entry] : [],
    )
    .slice(0, max)
    .map(({ id, question }) => ({ id, question }));
}

function getPopular(): { id: string; question: string }[] {
  return FAQ_ENTRIES.filter((entry) => entry.popular)
    .slice(0, MAX_SUGGESTIONS)
    .map(({ id, question }) => ({ id, question }));
}

/** Próximo exemplo ou explicação da aula que ainda não apareceu na conversa. */
function continueLesson(page: LessonPage, kind: "example" | "more", shown: string): Answer {
  const { lessons, summary } = page.module;
  const texts =
    kind === "example"
      ? lessons.flatMap((lesson) => lesson.examples).map((example) => `${example.title}\n${example.text}`)
      : [...lessons.flatMap((lesson) => lesson.content), summary.join("\n")];
  const next = texts.find((text) => text !== "" && !shown.includes(text));
  if (next === undefined) {
    const what = kind === "example" ? "Já te mostrei os exemplos" : "Já te mostrei tudo o que tenho";
    return { text: `${what} desta aula. Podes vê-la completa e fazer as atividades.`, link: linkTo(page), topic: page.to };
  }
  return {
    text: next,
    link: linkTo(page),
    topic: page.to,
    suggestions: kind === "example" ? [{ ...EXAMPLE, question: "Dá-me outro exemplo" }, MORE] : [EXAMPLE, MORE],
  };
}

/** "Que aulas tem o 7.º ano?" */
function listLessons(normalized: string): Answer | null {
  if (!/\b(aulas?|temas?|materia|aprend\w*|percurso|da se|dou)\b/.test(normalized)) return null;
  const year = /\b(\d{1,2}) ?[oa]? ?ano\b/.exec(normalized)?.[1];
  const pathTitle = year !== undefined ? `${year}.º ano` : /\badultos\b/.test(normalized) ? "Adultos" : null;
  const pages = lessonPages.filter((page) => page.pathTitle === pathTitle);
  if (pages.length === 0) return null;
  return {
    text: `O percurso ${pathTitle} tem ${pages.length} aulas:\n${pages.map((page, index) => `${index + 1}. ${page.module.title}`).join("\n")}`,
    link: { label: `Ver o percurso ${pathTitle}`, to: pages[0].to.slice(0, pages[0].to.lastIndexOf("/")) },
  };
}

/**
 * Escolhe a resposta. Uma pergunta do tema tem sempre resposta: se não houver
 * certeza, a mais próxima, com um aviso. Uma de outro assunto só a tem se for
 * parecida com uma das perguntas conhecidas.
 */
function answerFromSearch(results: SearchResult[], question: string): Answer {
  const aboutSite = isAboutSite(question);
  const isSure = ({ coverage, onTopic, similarity, matched }: SearchResult): boolean =>
    (similarity >= (aboutSite ? SURE_SIMILARITY : SURE_OTHER) && matched >= SURE_MATCH) ||
    (aboutSite && coverage >= SURE_COVERAGE && onTopic);
  const first = results.at(0);
  const isClose = first !== undefined && first.similarity * (0.5 + 0.5 * first.matched) >= MIN_LIKENESS;
  const best = aboutSite || isClose ? first : undefined;
  if (best === undefined) {
    const close = suggestFaq(results, undefined, MAX_SUGGESTIONS);
    return { text: NO_ANSWER, suggestions: close.length > 0 ? close : getPopular() };
  }

  const { entry, page, text } = best.passage;
  const lesson = page ?? lessonPages.find((other) => other.to === entry?.link?.to);
  const followUps = lesson === undefined ? [] : [EXAMPLE, MORE];
  return {
    text: isSure(best) ? text : `Não tenho a certeza de ter percebido. Talvez seja isto:\n${text}`,
    link: page !== undefined ? linkTo(page) : entry?.link,
    topic: lesson?.to,
    suggestions: [...followUps, ...suggestFaq(results, entry?.id, MAX_SUGGESTIONS - followUps.length)],
  };
}

/** Responde a uma mensagem, sabendo o que já foi dito e o percurso da pessoa. */
export function answerMessage(written: string, history: ChatMessage[], pathId: string | null): Answer {
  const message = expandShortForms(written);
  const normalized = normalizeText(message);

  if (DISTRESS.test(normalized)) return { text: DISTRESS_ANSWER };
  const smallTalk = SMALL_TALK.find(([pattern]) => pattern.test(normalized));
  if (smallTalk !== undefined) return { text: smallTalk[1], suggestions: getPopular() };

  const exact = FAQ_ENTRIES.find((entry) =>
    [entry.question, ...entry.variations].some((question) => normalizeText(question) === normalized),
  );
  if (exact === undefined && isAboutSomethingElse(message)) {
    return { text: OTHER_SUBJECT_ANSWER, suggestions: getPopular() };
  }
  const onlyExplanation = /^(o que (e|sao|significa)|como funciona|explica)\b/.test(normalized);
  const wantsAdvice = ADVICE.test(normalized) || (ASKS_TIPS.test(normalized) && !SAFE_TIPS.test(normalized));
  if (exact === undefined && wantsAdvice && !onlyExplanation) {
    return { text: ADVICE_ANSWER, suggestions: suggestFaq(searchSite(message, pathId), undefined, MAX_SUGGESTIONS) };
  }

  const list = listLessons(normalized);
  if (exact === undefined && list !== null) return list;

  const assistantMessages = history.filter(({ role }) => role === "assistant");
  const shown = assistantMessages.map(({ text }) => text).join("\n");
  const lastTopic = lessonPages.find((page) => page.to === assistantMessages.at(-1)?.topic);
  // A última pergunta com assunto: "não percebi" ou "dá-me um exemplo" não têm.
  const lastQuestion =
    history.findLast(({ role, text }) => {
      const previous = normalizeText(text);
      const hasSubject = !ASKS_MORE.test(previous) && !ASKS_EXAMPLE.test(previous) && !SMALL_TALK.some(([p]) => p.test(previous));
      return role === "user" && hasSubject && getWords(text).length > 0;
    })?.text ?? "";

  const wantsExample = exact === undefined && ASKS_EXAMPLE.test(normalized);
  if (wantsExample || ASKS_MORE.test(normalized)) {
    const kind = wantsExample ? "example" : "more";
    // "Dá um exemplo de inflação" traz o assunto; "dá um exemplo" usa o da conversa.
    const subject = normalized.replace(/\b(da|das|dar|outros?|mostra|exemplos?|podes)\b/g, " ");
    const ownSubject = wantsExample && getWords(subject).length > 0;
    const found = ownSubject
      ? searchSite(subject, pathId).find(({ passage, coverage }) => passage.page !== undefined && coverage >= SURE_COVERAGE)
      : undefined;
    const page = ownSubject ? found?.passage.page : lastTopic;
    if (page !== undefined) return continueLesson(page, kind, shown);
    if (!ownSubject) return { text: "Sobre o quê? Diz-me o assunto, por exemplo: juros.", suggestions: getPopular() };
  }

  if (exact === undefined && CONTINUES.test(normalized) && getWords(message).length <= SHORT_MESSAGE) {
    return answerFromSearch(searchSite(`${message} ${lastQuestion}`, pathId), `${message} ${lastQuestion}`);
  }
  const results = searchSite(exact === undefined ? normalized.replace(ASKS_TIPS, " ") : message, pathId);
  if (exact !== undefined) {
    // Uma pergunta frequente, palavra por palavra: a resposta é a dela.
    const own = results.find(({ passage }) => passage.entry?.id === exact.id);
    if (own !== undefined) return answerFromSearch([{ ...own, coverage: 1, onTopic: true }, ...results], message);
  }
  return answerFromSearch(results, message);
}
