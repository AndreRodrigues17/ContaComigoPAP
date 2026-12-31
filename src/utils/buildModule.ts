import type { Activity, Lesson, Module, Question } from "../types";
import { keepNumbersTogetherDeep } from "./keepNumbersTogether";
import { parseModuleHtml } from "./parseModuleHtml";

/**
 * Dados técnicos de um módulo (tudo o que não é texto corrido):
 * identificação, ordem e as atividades/perguntas da sua única lição.
 * O texto (introdução, explicação, exemplos, resumo, conclusão) vem
 * sempre do ficheiro `modulo.html` ao lado, através de `buildModule`.
 */
export type ModuleDefinition = {
  id: string;
  title: string;
  description: string;
  order: number;
  lessonId: string;
  activities: Activity[];
  questions: Question[];
  /** Aula prática ou teste de fim de nível. */
  kind?: "practice" | "test";
};

/**
 * Junta os dados técnicos (`modulo.ts`) com o texto escrito em HTML
 * (`modulo.html`) para produzir um `Module` completo, pronto a usar
 * pelas páginas de percurso e de módulo. Todos os textos passam por
 * `keepNumbersTogetherDeep`, para um valor (ex.: "500 €") nunca ficar com
 * o "€" sozinho na linha de baixo.
 */
export function buildModule(definition: ModuleDefinition, html: string): Module {
  const parsed = parseModuleHtml(html);

  const lesson: Lesson = {
    id: definition.lessonId,
    title: definition.title,
    description: definition.description,
    intro: parsed.intro,
    content: parsed.content,
    ...(parsed.blocks !== undefined ? { blocks: parsed.blocks } : {}),
    examples: parsed.examples,
    activities: definition.activities,
    questions: definition.questions,
  };

  return keepNumbersTogetherDeep({
    id: definition.id,
    title: definition.title,
    description: definition.description,
    order: definition.order,
    lessons: [lesson],
    summary: parsed.summary,
    conclusion: parsed.conclusion,
    ...(definition.kind !== undefined ? { kind: definition.kind } : {}),
    ...(parsed.recap.length > 0 ? { recap: parsed.recap } : {}),
  });
}
