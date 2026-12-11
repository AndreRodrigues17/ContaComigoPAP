import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 3.º ano — "Preciso ou quero?". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "preciso-ou-quero",
    title: "Preciso ou quero?",
    description: "Necessidades e desejos.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-necessidade-ou-desejo",
        type: "classify",
        title: "Necessidade ou desejo?",
        instructions: "Coloca cada coisa no grupo certo: é uma necessidade ou um desejo?",
        config: {
          categories: [
            { id: "necessidade", label: "Necessidade" },
            { id: "desejo", label: "Desejo" },
          ],
          items: [
            { id: "item-comida", label: "Comida para o jantar", correctCategoryId: "necessidade" },
            { id: "item-videojogo", label: "Um videojogo novo", correctCategoryId: "desejo" },
            { id: "item-agua", label: "Água para beber", correctCategoryId: "necessidade" },
            { id: "item-gelado", label: "Um gelado", correctCategoryId: "desejo" },
            { id: "item-casaco", label: "Um casaco para o inverno", correctCategoryId: "necessidade" },
            { id: "item-cromos", label: "Uma caderneta de cromos", correctCategoryId: "desejo" },
            { id: "item-medico", label: "Ir ao médico quando estou doente", correctCategoryId: "necessidade" },
            { id: "item-peluche", label: "Mais um peluche", correctCategoryId: "desejo" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Qual destas coisas é uma necessidade?",
        options: [
          { id: "opt-a", label: "Um brinquedo novo" },
          { id: "opt-b", label: "Comer todos os dias" },
          { id: "opt-c", label: "Um gelado" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Comer é uma necessidade: precisamos de comida para viver com saúde.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "Os desejos são maus e nunca os devemos comprar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Ter desejos é normal. Só temos de tratar primeiro das necessidades.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "Já tens uns ténis bons para a escola e queres uns de marca muito caros. Esses ténis são…",
        options: [
          { id: "opt-a", label: "Uma necessidade" },
          { id: "opt-b", label: "Um desejo" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Como já tens uns ténis bons, os novos são um desejo.",
      },
    ],
  },
  moduloHtml,
);
