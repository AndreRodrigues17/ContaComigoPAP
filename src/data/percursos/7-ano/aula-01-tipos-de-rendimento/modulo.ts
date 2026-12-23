import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 7.º ano — "Tipos de rendimento". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "tipos-de-rendimento",
    title: "Tipos de rendimento",
    description: "Trabalho, juros, rendas e apoios.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-grupo-de-rendimento",
        type: "classify",
        title: "De que grupo é este rendimento?",
        instructions: "Põe cada rendimento no grupo certo.",
        config: {
          categories: [
            { id: "trabalho", label: "Trabalho" },
            { id: "capital", label: "Capital" },
            { id: "predial", label: "Predial" },
            { id: "apoios", label: "Apoios e pensões" },
          ],
          items: [
            { id: "item-salario", label: "Salário de uma enfermeira", correctCategoryId: "trabalho" },
            { id: "item-juros", label: "Juros de um depósito", correctCategoryId: "capital" },
            { id: "item-renda-loja", label: "Renda de uma loja arrendada", correctCategoryId: "predial" },
            { id: "item-desemprego", label: "Subsídio de desemprego", correctCategoryId: "apoios" },
            { id: "item-eletricista", label: "Pagamento de um cliente a um eletricista por conta própria", correctCategoryId: "trabalho" },
            { id: "item-dividendos", label: "Dividendos de uma empresa", correctCategoryId: "capital" },
            { id: "item-garagem", label: "60 € por mês pelo arrendamento de uma garagem", correctCategoryId: "predial" },
            { id: "item-reforma", label: "Pensão de reforma", correctCategoryId: "apoios" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Qual destes é um rendimento de capital?",
        options: [
          { id: "opt-a", label: "O salário de um motorista" },
          { id: "opt-b", label: "O abono de família" },
          { id: "opt-c", label: "Os juros de um depósito" },
        ],
        correctOptionId: "opt-c",
        explanation: "Os juros vêm do dinheiro que já se tem guardado.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Uma família recebe 1100 € de salário, 450 € de pensão e 60 € de renda de uma garagem. Qual é o rendimento total do mês?",
        options: [
          { id: "opt-a", label: "1550 €" },
          { id: "opt-b", label: "1610 €" },
          { id: "opt-c", label: "1660 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "1100 € + 450 € + 60 € = 1610 €.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Quem trabalha por conta própria recebe sempre o mesmo valor todos os meses.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Depende dos clientes e dos serviços feitos em cada mês.",
      },
    ],
  },
  moduloHtml,
);
