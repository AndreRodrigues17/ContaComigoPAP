import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 3 de Adultos — "Crédito, empréstimos e dívidas".
 * Reutiliza "loan-simulator" (agora com taxa de esforço, via
 * `netMonthlyIncomeCents`) e "classify"; usa a nova atividade
 * "debt-strategy" para comparar bola de neve vs. avalanche.
 */
export const modulo3: Module = buildModule(
  {
    id: "credito-emprestimos-e-dividas",
    title: "Crédito, empréstimos e dívidas",
    description: "TAN, TAEG, taxa de esforço, consolidação, sinais de sobre-endividamento e estratégias de pagamento.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-simulador-credito-pessoal",
        type: "loan-simulator",
        title: "O crédito pessoal do Hugo",
        instructions:
          "Calcula a prestação mensal do crédito pessoal do Hugo antes de ver o resumo, incluindo a taxa de esforço face ao rendimento dele.",
        config: {
          loanLabel: "Crédito pessoal de 6000 €, TAN de 9%, prazo de 48 meses. O Hugo ganha 1400 € líquidos por mês.",
          principalCents: 600000,
          annualRatePercent: 9,
          months: 48,
          netMonthlyIncomeCents: 140000,
        },
      },
      {
        id: "atividade-estrategia-dividas",
        type: "debt-strategy",
        title: "As três dívidas do Tiago",
        instructions:
          "O Tiago tem três dívidas em simultâneo e 320 € por mês para lhes dedicar. Compara as duas estratégias de pagamento.",
        config: {
          monthlyBudgetCents: 32000,
          debts: [
            {
              id: "divida-auto",
              label: "Crédito automóvel",
              balanceCents: 150000,
              annualRatePercent: 6,
              minPaymentCents: 4000,
            },
            {
              id: "divida-pessoal",
              label: "Crédito pessoal",
              balanceCents: 300000,
              annualRatePercent: 12,
              minPaymentCents: 8000,
            },
            {
              id: "divida-cartao",
              label: "Cartão de crédito",
              balanceCents: 500000,
              annualRatePercent: 20,
              minPaymentCents: 12000,
            },
          ],
        },
      },
      {
        id: "atividade-decisoes-divida",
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
              id: "sit-falar-banco-cedo",
              label: "Contactar o banco assim que se percebe que vai ser difícil pagar uma prestação.",
              correctCategoryId: "prudente",
            },
            {
              id: "sit-credito-para-pagar-credito",
              label: "Pedir um novo crédito só para pagar as prestações de créditos anteriores.",
              correctCategoryId: "arriscado",
            },
            {
              id: "sit-comparar-taeg-varios-bancos",
              label: "Comparar a TAEG de propostas de vários bancos antes de escolher um crédito.",
              correctCategoryId: "prudente",
            },
            {
              id: "sit-esconder-dividas",
              label: "Esconder do resto da família a existência de dívidas em atraso.",
              correctCategoryId: "arriscado",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Porque é que a TAEG costuma ser mais alta do que a TAN?",
        options: [
          { id: "opt-a", label: "Porque inclui outros custos do crédito, além dos juros" },
          { id: "opt-b", label: "Porque é calculada com um prazo mais longo" },
          { id: "opt-c", label: "Não costuma ser mais alta, são sempre iguais" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! A TAEG inclui comissões e outros encargos, por isso é o melhor indicador para comparar.",
      },
      {
        id: "pergunta-3-2",
        type: "true-false",
        prompt: "Consolidar várias dívidas numa só costuma baixar a prestação mensal, mas normalmente aumenta o total de juros pagos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! O prazo mais longo costuma significar mais juros pagos ao longo do tempo, mesmo com prestações mais baixas.",
      },
      {
        id: "pergunta-3-3",
        type: "multiple-choice",
        prompt: "Qual é a principal vantagem da estratégia de \"avalanche\" no pagamento de dívidas?",
        options: [
          { id: "opt-a", label: "Costuma pagar menos juros no total" },
          { id: "opt-b", label: "É sempre mais fácil de manter do que a bola de neve" },
          { id: "opt-c", label: "Elimina a necessidade de pagar os valores mínimos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Ao atacar primeiro a taxa mais alta, a avalanche costuma poupar mais dinheiro em juros no total.",
      },
    ],
  },
  moduloHtml,
);
