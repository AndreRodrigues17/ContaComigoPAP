import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 4 do Ensino Secundário — "Crédito, dívida e decisões responsáveis".
 * Nova atividade "loan-simulator" (prestação, total pago e juros) e
 * atividade "classify" (reutilizada) para "Decisão prudente" / "Decisão
 * arriscada" — não foi criado um "scenario-judge" separado.
 */
export const modulo4: Module = buildModule(
  {
    id: "credito-divida-e-decisoes-responsaveis",
    title: "Crédito, dívida e decisões responsáveis",
    description: "Tipos de crédito, TAEG, prestação mensal, taxa de esforço e sobre-endividamento.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-simulador-credito",
        type: "loan-simulator",
        title: "Simulador de crédito automóvel",
        instructions: "Calcula a prestação mensal de um crédito automóvel antes de ver o resumo da amortização.",
        config: {
          loanLabel: "Crédito automóvel de 10 000 €, TAN de 7%, prazo de 60 meses.",
          principalCents: 1000000,
          annualRatePercent: 7,
          months: 60,
        },
      },
      {
        id: "atividade-decisoes-credito",
        type: "classify",
        title: "Decisão prudente ou arriscada?",
        instructions: "Classifica cada situação como \"Decisão prudente\" ou \"Decisão arriscada\".",
        config: {
          categories: [
            { id: "prudente", label: "Decisão prudente" },
            { id: "arriscado", label: "Decisão arriscada" },
          ],
          items: [
            {
              id: "sit-comparar-taeg",
              label: "Comparar a TAEG de várias propostas de crédito antes de escolher uma.",
              correctCategoryId: "prudente",
            },
            {
              id: "sit-pagamento-minimo",
              label: "Pagar sempre só o valor mínimo do cartão de crédito, mês após mês.",
              correctCategoryId: "arriscado",
            },
            {
              id: "sit-taxa-esforco-alta",
              label: "Aceitar um crédito cuja prestação representa 45% do rendimento líquido mensal.",
              correctCategoryId: "arriscado",
            },
            {
              id: "sit-calcular-antes",
              label: "Calcular a taxa de esforço antes de aceitar um crédito, para confirmar que é sustentável.",
              correctCategoryId: "prudente",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "O que é a TAEG?",
        options: [
          { id: "opt-a", label: "Só a taxa de juro anual, sem mais custos" },
          { id: "opt-b", label: "A taxa que inclui juros e outros custos associados ao crédito" },
          { id: "opt-c", label: "O nome do banco que concede o crédito" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! A TAEG inclui juros e outros custos, por isso é o melhor indicador para comparar.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "O custo total de um crédito costuma ser superior ao valor pedido emprestado.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Por causa dos juros, paga-se normalmente mais do que o valor pedido.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "Se alguém ganha 1000 € líquidos por mês e paga 400 € de prestações de crédito, qual é a taxa de esforço?",
        options: [
          { id: "opt-a", label: "4%" },
          { id: "opt-b", label: "40%" },
          { id: "opt-c", label: "400%" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 400 € ÷ 1000 € = 40% — uma taxa de esforço considerada alta.",
      },
    ],
  },
  moduloHtml,
);
