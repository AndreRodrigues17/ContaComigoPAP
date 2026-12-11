import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 3 do 1.º Ciclo — "Preciso ou quero?". Texto em `modulo.html`. */
export const modulo3: Module = buildModule(
  {
    id: "preciso-ou-quero",
    title: "Preciso ou quero?",
    description: "Aprende a diferença entre o que precisamos mesmo e o que só desejamos.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-preciso-quero",
        type: "classify",
        title: "Preciso ou quero?",
        instructions: "Classifica cada coisa como uma necessidade ou um desejo.",
        config: {
          categories: [
            { id: "preciso", label: "Preciso" },
            { id: "quero", label: "Quero" },
          ],
          items: [
            { id: "item-pao", label: "Pão para o lanche", correctCategoryId: "preciso" },
            { id: "item-jogo-video", label: "Um jogo de vídeo novo", correctCategoryId: "quero" },
            { id: "item-casaco", label: "Um casaco de inverno", correctCategoryId: "preciso" },
            { id: "item-doces", label: "Um saco de doces", correctCategoryId: "quero" },
            { id: "item-agua", label: "Água para beber", correctCategoryId: "preciso" },
            { id: "item-boneco-colecao", label: "Um boneco de coleção", correctCategoryId: "quero" },
            { id: "item-material-escolar", label: "Cadernos para a escola", correctCategoryId: "preciso" },
            { id: "item-cromo", label: "Cromos para trocar com amigos", correctCategoryId: "quero" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Qual destas é sempre uma necessidade?",
        options: [
          { id: "opt-a", label: "Um brinquedo novo" },
          { id: "opt-b", label: "Comida" },
          { id: "opt-c", label: "Um jogo de tabuleiro" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! A comida é uma necessidade: precisamos dela para viver.",
      },
      {
        id: "pergunta-3-2",
        type: "true-false",
        prompt: "É errado ter desejos, como querer um brinquedo novo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Não é errado nada! Ter desejos é normal. O importante é saber distingui-los das necessidades.",
      },
      {
        id: "pergunta-3-3",
        type: "multiple-choice",
        prompt: "Tens pouco dinheiro. O que faz mais sentido fazer primeiro?",
        options: [
          { id: "opt-a", label: "Tratar das necessidades" },
          { id: "opt-b", label: "Comprar logo o que quero" },
          { id: "opt-c", label: "Gastar tudo sem pensar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! Quando o dinheiro é pouco, faz sentido tratar primeiro das necessidades.",
      },
    ],
  },
  moduloHtml,
);
