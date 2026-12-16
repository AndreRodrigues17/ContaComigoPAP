import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 7.º ano — "A regra 50/30/20". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "a-regra-50-30-20",
    title: "A regra 50/30/20",
    description: "Necessidades, desejos e poupança.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-em-que-parte",
        type: "classify",
        title: "Em que parte fica?",
        instructions: "Põe cada gasto da Célia na parte certa da regra 50/30/20.",
        config: {
          categories: [
            { id: "necessidades", label: "50% Necessidades" },
            { id: "desejos", label: "30% Desejos" },
            { id: "poupanca", label: "20% Poupança" },
          ],
          items: [
            { id: "item-renda", label: "Renda da casa", correctCategoryId: "necessidades" },
            { id: "item-concerto", label: "Bilhete para um concerto", correctCategoryId: "desejos" },
            { id: "item-reserva", label: "Dinheiro posto de lado para imprevistos", correctCategoryId: "poupanca" },
            { id: "item-medicamentos", label: "Medicamentos receitados", correctCategoryId: "necessidades" },
            { id: "item-jantar", label: "Jantar fora com amigos", correctCategoryId: "desejos" },
            { id: "item-passe", label: "Passe para ir trabalhar", correctCategoryId: "necessidades" },
            { id: "item-deposito", label: "Depósito numa conta de poupança", correctCategoryId: "poupanca" },
          ],
        },
      },
      {
        id: "atividade-dividir-mesada",
        type: "budget-planner",
        title: "Divide a mesada do Jaime",
        instructions:
          "O Jaime recebe 40 €. Calcula 50%, 30% e 20% e distribui o dinheiro pelas três partes. Não podes passar o máximo de cada uma.",
        config: {
          totalCents: 4000,
          categories: [
            { id: "necessidades", label: "Necessidades (50%)", maxCents: 2000 },
            { id: "desejos", label: "Desejos (30%)", maxCents: 1200 },
            { id: "poupanca", label: "Poupança (20%)", maxCents: 800 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Uma pessoa recebe 1500 € por mês. Pela regra 50/30/20, quanto deve poupar?",
        options: [
          { id: "opt-a", label: "150 €" },
          { id: "opt-b", label: "300 €" },
          { id: "opt-c", label: "450 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "20% de 1500 € são 1500 × 0,20 = 300 €.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Recebes 60 € e gastas 30 € em jogos e cinema. Que percentagem vai para desejos?",
        options: [
          { id: "opt-a", label: "30%" },
          { id: "opt-b", label: "50%" },
          { id: "opt-c", label: "60%" },
        ],
        correctOptionId: "opt-b",
        explanation: "30 a dividir por 60 dá 0,50, ou seja, 50%. É mais do que os 30% da regra.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "A regra 50/30/20 tem de ser cumprida exatamente por todas as famílias.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A regra é um guia e cada família adapta-a à sua situação.",
      },
    ],
  },
  moduloHtml,
);
