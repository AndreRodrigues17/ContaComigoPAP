/**
 * Tipos do Assistente ContaComigo (Fase 11) — FAQ interativo.
 *
 * Tal como os restantes tipos do projeto, vivem separados dos componentes
 * (JSX = estrutura, TS = tipos/lógica/estado, CSS = design).
 */

/** Categorias da base de perguntas frequentes. */
export type FaqCategory =
  | "basics"
  | "budget"
  | "banking"
  | "interest-inflation"
  | "credit"
  | "taxes-insurance"
  | "housing-retirement"
  | "investing"
  | "security"
  | "platform"
  | "about";

/**
 * Uma entrada da base de perguntas e respostas. Adicionar uma pergunta
 * nova deve exigir apenas editar um ficheiro em `src/data/faq/`.
 */
export type FaqEntry = {
  id: string;
  category: FaqCategory;
  /** Pergunta principal (aparece nas sugestões). */
  question: string;
  /** Outras formas de perguntar (mínimo 4), incluindo informais e com erros comuns. */
  variations: string[];
  /** Palavras-chave importantes para a correspondência. */
  keywords: string[];
  /** Resposta curta (2 a 5 frases), em texto simples. */
  answer: string;
  /** Ligação ao módulo, simulador ou página mais relevante, quando existe. */
  link?: { label: string; to: string };
  /** Ids de perguntas relacionadas (mostradas como sugestões após a resposta). */
  relatedIds?: string[];
  /** Perguntas populares aparecem sempre nas sugestões iniciais. */
  popular?: boolean;
};

/** Resultado da avaliação de uma entrada contra uma pergunta (0 a 1). */
export type MatchResult = {
  entry: FaqEntry;
  score: number;
};

/** Uma mensagem da conversa do assistente. */
export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  link?: { label: string; to: string };
  /** Sugestões clicáveis mostradas com a mensagem (perguntas relacionadas). */
  suggestions?: { id: string; question: string }[];
  createdAt: string;
};

/** Tipo de resposta do assistente para uma pergunta recebida. */
export type AssistantReply =
  | { kind: "answer"; entry: FaqEntry; also: MatchResult[] }
  | { kind: "no-answer"; suggestions: MatchResult[] }
  | { kind: "advice"; suggestions: MatchResult[] };
