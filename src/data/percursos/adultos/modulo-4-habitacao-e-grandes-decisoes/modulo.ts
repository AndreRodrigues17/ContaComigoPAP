import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 4 de Adultos — "Habitação e grandes decisões".
 * Reutiliza "loan-simulator" (agora com entrada e comparação de subida de
 * taxa, via `downPaymentCents` e `comparisonAnnualRatePercent`) e usa a
 * nova atividade "rent-vs-buy" para comparar arrendar com comprar.
 */
export const modulo4: Module = buildModule(
  {
    id: "habitacao-e-grandes-decisoes",
    title: "Habitação e grandes decisões",
    description: "Arrendar vs. comprar, crédito habitação, Euribor, custos da casa e custo total de ter carro.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-credito-habitacao",
        type: "loan-simulator",
        title: "O crédito habitação do casal Rocha",
        instructions:
          "Calcula a prestação mensal do crédito habitação antes de ver o resumo, incluindo o efeito de uma subida da taxa de juro.",
        config: {
          loanLabel: "Casa de 180 000 €, entrada de 20%, montante financiado de 144 000 €, taxa de 3,5%, prazo de 360 meses (30 anos).",
          principalCents: 14400000,
          annualRatePercent: 3.5,
          months: 360,
          downPaymentCents: 3600000,
          comparisonAnnualRatePercent: 5,
        },
      },
      {
        id: "atividade-arrendar-vs-comprar",
        type: "rent-vs-buy",
        title: "Arrendar ou comprar, numa janela de 10 anos",
        instructions:
          "Compara o custo total acumulado de arrendar com o de comprar a mesma casa, ao longo de 10 anos.",
        config: {
          years: 10,
          initialMonthlyRentCents: 70000,
          annualRentIncreasePercent: 2,
          homePriceCents: 18000000,
          downPaymentPercent: 20,
          initialCostsPercent: 5,
          annualRatePercent: 3.5,
          loanMonths: 360,
          monthlyCondominiumCents: 5000,
          annualMaintenanceCents: 100000,
          annualImiCents: 30000,
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "O que é a Euribor, de forma simples?",
        options: [
          { id: "opt-a", label: "Uma taxa de referência europeia usada em muitos créditos de taxa variável" },
          { id: "opt-b", label: "Um imposto pago na compra de uma casa" },
          { id: "opt-c", label: "O nome do seguro obrigatório do crédito habitação" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Quando a Euribor sobe, a prestação de um crédito a taxa variável tende a subir também.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "O IMT e o imposto de selo são pagos todos os anos, enquanto a casa for propriedade da pessoa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation:
          "Certo! O IMT e o imposto de selo são pagos uma única vez, na compra. O IMI é que é pago todos os anos.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "Ao comparar dois carros com o mesmo preço de compra, o que mais pode fazer o custo total diferir ao longo dos anos?",
        options: [
          { id: "opt-a", label: "Só a cor do carro" },
          { id: "opt-b", label: "Seguro, combustível, manutenção e impostos" },
          { id: "opt-c", label: "Nada — se o preço é igual, o custo total também é" },
        ],
        correctOptionId: "opt-b",
        explanation: "Exato! O custo total de propriedade vai muito além do preço de compra.",
      },
    ],
  },
  moduloHtml,
);
