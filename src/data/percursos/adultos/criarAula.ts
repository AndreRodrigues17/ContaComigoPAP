import type { Activity, Module, PlannedLesson, Question } from "../../../types";
import { buildModule } from "../../../utils/buildModule";
import { keepNumbersTogetherDeep } from "../../../utils/keepNumbersTogether";
import { plano } from "./plano";

/** Procura uma aula no plano. Falha logo se o id não existir, para não passar despercebido. */
function procurarNoPlano(id: string): PlannedLesson {
  for (const level of plano) {
    for (const block of level.blocks) {
      const planned = block.lessons.find((lesson) => lesson.id === id);
      if (planned !== undefined) return planned;
    }
  }
  throw new Error(`A aula "${id}" não existe no plano de Adultos (plano.ts).`);
}

/**
 * Cria uma aula de Adultos. O título, a descrição e a ordem vêm do plano
 * (`plano.ts`), por isso só se escrevem lá. O texto vem do `modulo.html`.
 */
export function criarAula(
  id: string,
  dados: { activities: Activity[]; questions: Question[] },
  html: string,
): Module {
  const planned = procurarNoPlano(id);
  return buildModule(
    {
      id: planned.id,
      title: planned.title,
      description: planned.description,
      order: planned.order,
      lessonId: "licao-1",
      activities: dados.activities,
      questions: dados.questions,
      ...(planned.kind === "practice" ? { kind: "practice" as const } : {}),
    },
    html,
  );
}

/**
 * Cria o teste de fim de nível: só tem perguntas, sem texto, exemplos
 * nem atividades.
 */
export function criarTeste(id: string, questions: Question[]): Module {
  const planned = procurarNoPlano(id);
  return keepNumbersTogetherDeep({
    id: planned.id,
    title: planned.title,
    description: planned.description,
    order: planned.order,
    lessons: [
      {
        id: "licao-1",
        title: planned.title,
        description: planned.description,
        intro: [],
        content: [],
        examples: [],
        activities: [],
        questions,
      },
    ],
    summary: [],
    conclusion: "",
    kind: "test" as const,
  });
}
