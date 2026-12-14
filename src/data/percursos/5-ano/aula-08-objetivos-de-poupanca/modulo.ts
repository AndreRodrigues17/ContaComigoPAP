import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 5.º ano — "Objetivos de poupança". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "objetivos-de-poupanca",
    title: "Objetivos de poupança",
    description: "Curto e longo prazo.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-curto-ou-longo",
        type: "classify",
        title: "Curto ou longo prazo?",
        instructions: "Diz se cada objetivo é de curto prazo (menos de um ano) ou de longo prazo (mais de um ano).",
        config: {
          categories: [
            { id: "curto", label: "Curto prazo" },
            { id: "longo", label: "Longo prazo" },
          ],
          items: [
            { id: "item-livro", label: "Um livro de 12 € para o mês que vem", correctCategoryId: "curto" },
            { id: "item-finalistas", label: "A viagem de finalistas do 12.º ano", correctCategoryId: "longo" },
            { id: "item-auscultadores", label: "Uns auscultadores de 30 € até ao verão", correctCategoryId: "curto" },
            { id: "item-computador", label: "Um computador para daqui a dois anos", correctCategoryId: "longo" },
            { id: "item-bilhete", label: "O bilhete para um concerto daqui a três meses", correctCategoryId: "curto" },
            { id: "item-carta", label: "A carta de condução, aos 18 anos", correctCategoryId: "longo" },
          ],
        },
      },
      {
        id: "atividade-objetivo-auscultadores",
        type: "savings-goal",
        title: "Os auscultadores",
        instructions: "Queres uns auscultadores de 30 €. Experimenta quanto podes poupar por mês e vê quantos meses demoras.",
        config: {
          goalLabel: "Auscultadores",
          goalCents: 3000,
          suggestedWeeklyCents: [300, 500, 1000],
          periodLabel: "mês",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Qual destes é o objetivo mais bem definido?",
        options: [
          { id: "opt-a", label: "\"Quero poupar\"" },
          { id: "opt-b", label: "\"Quero uns ténis de 40 € até ao Natal\"" },
          { id: "opt-c", label: "\"Quero ter muito dinheiro\"" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Diz o quê, quanto custa e até quando.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Queres juntar 30 € em 6 meses. Quanto tens de poupar por mês?",
        options: [
          { id: "opt-a", label: "3 €" },
          { id: "opt-b", label: "5 €" },
          { id: "opt-c", label: "6 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 30 € a dividir por 6 meses dá 5 € por mês.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Um objetivo de longo prazo é o que se alcança em menos de um mês.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Longo prazo é mais de um ano.",
      },
    ],
  },
  moduloHtml,
);
