import type { Activity, Lesson, Module, Question } from "../types";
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
};

/**
 * Junta os dados técnicos (`modulo.ts`) com o texto escrito em HTML
 * (`modulo.html`) para produzir um `Module` completo, pronto a usar
 * pelas páginas de percurso e de módulo.
 */
export function buildModule(definition: ModuleDefinition, html: string): Module {
  const parsed = parseModuleHtml(html);

  const lesson: Lesson = {
    id: definition.lessonId,
    title: definition.title,
    description: definition.description,
    intro: parsed.intro,
    content: parsed.content,
    examples: parsed.examples,
    activities: definition.activities,
    questions: definition.questions,
  };

  return {
    id: definition.id,
    title: definition.title,
    description: definition.description,
    order: definition.order,
    lessons: [lesson],
    summary: parsed.summary,
    conclusion: parsed.conclusion,
  };
}
