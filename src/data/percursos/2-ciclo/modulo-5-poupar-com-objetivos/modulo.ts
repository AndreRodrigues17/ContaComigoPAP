import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 5 do 2.º Ciclo — "Poupar com objetivos". */
export const modulo5: Module = buildModule(
  {
    id: "poupar-com-objetivos",
    title: "Poupar com objetivos",
    description: "Aprende a planear um objetivo de poupança com valor e prazo.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-planeador-objetivo",
        type: "savings-goal",
        title: "Planeia o teu objetivo",
        instructions:
          "O objetivo são 60 € para um jogo novo. Escolhe (ou escreve) quanto queres poupar por semana e vê quantas semanas precisas.",
        config: {
          goalLabel: "Jogo novo",
          goalCents: 6000,
          suggestedWeeklyCents: [500, 1000, 1500],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Queres poupar 40 € em 4 semanas. Quanto precisas de poupar por semana?",
        options: [
          { id: "opt-a", label: "5 €" },
          { id: "opt-b", label: "10 €" },
          { id: "opt-c", label: "20 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 40 € a dividir por 4 semanas dá 10 € por semana.",
      },
      {
        id: "pergunta-5-2",
        type: "true-false",
        prompt: "Poupar exige paciência e disciplina.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! É preciso continuar a poupar mesmo quando apetece gastar o dinheiro noutra coisa.",
      },
      {
        id: "pergunta-5-3",
        type: "multiple-choice",
        prompt: "Se poupas 2 € por semana durante um ano (52 semanas), quanto tens no total?",
        options: [
          { id: "opt-a", label: "24 €" },
          { id: "opt-b", label: "52 €" },
          { id: "opt-c", label: "104 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "Muito bem! 2 € × 52 semanas = 104 €. Pequenas poupanças acumulam-se bastante ao longo do tempo.",
      },
    ],
  },
  moduloHtml,
);
