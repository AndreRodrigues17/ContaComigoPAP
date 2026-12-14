import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 5.º ano — "Diário de despesas". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "diario-de-despesas",
    title: "Diário de despesas",
    description: "Anotar tudo o que se gasta durante um mês.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-agrupar-despesas",
        type: "classify",
        title: "Arrumar o diário",
        instructions: "Estas são as despesas do diário do Tomás. Junta cada uma no grupo certo: comida, lazer ou escola.",
        config: {
          categories: [
            { id: "comida", label: "Comida" },
            { id: "lazer", label: "Lazer" },
            { id: "escola", label: "Escola" },
          ],
          items: [
            { id: "item-lanche", label: "2 de março — lanche no bar — 1,50 €", correctCategoryId: "comida" },
            { id: "item-cinema", label: "4 de março — cinema — 6 €", correctCategoryId: "lazer" },
            { id: "item-caderno", label: "6 de março — caderno — 2 €", correctCategoryId: "escola" },
            { id: "item-gelado", label: "9 de março — gelado — 1,50 €", correctCategoryId: "comida" },
            { id: "item-jogo", label: "12 de março — jogo para o telemóvel — 3 €", correctCategoryId: "lazer" },
            { id: "item-canetas", label: "15 de março — canetas — 2,50 €", correctCategoryId: "escola" },
            { id: "item-cromos", label: "20 de março — cromos — 2 €", correctCategoryId: "lazer" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "No diário do Tomás, quanto gastou ele em lazer (6 € + 3 € + 2 €)?",
        options: [
          { id: "opt-a", label: "9 €" },
          { id: "opt-b", label: "11 €" },
          { id: "opt-c", label: "13 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 6 € + 3 € + 2 € = 11 €. Foi onde gastou mais.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Um chocolate de 1 € por dia, durante 30 dias, quanto custa?",
        options: [
          { id: "opt-a", label: "1 €" },
          { id: "opt-b", label: "7 €" },
          { id: "opt-c", label: "30 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "Isso mesmo! Pequenos gastos repetidos somam muito.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "No diário de despesas só vale a pena anotar as compras grandes.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Os gastos pequenos são os que mais facilmente se esquecem.",
      },
    ],
  },
  moduloHtml,
);
