import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 4 do 1.º Ciclo — "Aprender a poupar". Texto em `modulo.html`. */
export const modulo4: Module = buildModule(
  {
    id: "aprender-a-poupar",
    title: "Aprender a poupar",
    description: "Descobre o que é poupar e como um mealheiro te ajuda a atingir objetivos.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-mealheiro",
        type: "piggy-bank",
        title: "O teu mealheiro",
        instructions: "Escolhe quanto guardar a cada semana e enche a barra até atingires o objetivo.",
        config: {
          goalLabel: "Brinquedo novo",
          goalCents: 1200,
          weeklyOptionsCents: [50, 100, 200, 500],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "O que significa poupar?",
        options: [
          { id: "opt-a", label: "Gastar tudo de uma vez" },
          { id: "opt-b", label: "Guardar dinheiro para usar mais tarde" },
          { id: "opt-c", label: "Emprestar dinheiro a um amigo" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Poupar é guardar uma parte do dinheiro para usar mais tarde.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "Poupar dinheiro pode ajudar a comprar algo especial no futuro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Guardar um pouco de cada vez ajuda a atingir objetivos maiores.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "Se o teu objetivo é 12 € e já guardaste 8 €, quanto falta?",
        options: [
          { id: "opt-a", label: "2 €" },
          { id: "opt-b", label: "4 €" },
          { id: "opt-c", label: "20 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 12 € menos 8 € são 4 € que ainda faltam guardar.",
      },
    ],
  },
  moduloHtml,
);
