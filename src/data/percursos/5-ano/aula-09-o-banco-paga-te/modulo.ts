import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 5.º ano — "O banco paga-te?". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "o-banco-paga-te",
    title: "O banco paga-te?",
    description: "Os juros como prémio por poupar.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-juros-do-deposito",
        type: "simple-interest",
        title: "Os juros do depósito",
        instructions:
          "Calcula quanto recebes de juros neste depósito. Lembra-te: 2% são 2 € por cada 100 €, em cada ano.",
        config: {
          scenarioLabel: "Depositas 100 € num depósito a prazo com taxa de 2% ao ano e deixas lá o dinheiro 3 anos.",
          capitalCents: 10000,
          ratePercent: 2,
          years: 3,
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "O que são os juros de um depósito?",
        options: [
          { id: "opt-a", label: "Um prémio que o banco paga por guardares lá o dinheiro" },
          { id: "opt-b", label: "Uma multa por ter dinheiro no banco" },
          { id: "opt-c", label: "O nome do cartão do banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Os juros juntam-se ao teu dinheiro.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "Depositas 200 € com taxa de 2% ao ano. Quanto recebes de juros num ano?",
        options: [
          { id: "opt-a", label: "2 €" },
          { id: "opt-b", label: "4 €" },
          { id: "opt-c", label: "20 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 2 € por cada 100 €, e 200 € são duas vezes 100 €: 4 €.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "Deixar o dinheiro mais tempo no depósito dá mais juros.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Cada ano que passa junta mais juros.",
      },
    ],
  },
  moduloHtml,
);
