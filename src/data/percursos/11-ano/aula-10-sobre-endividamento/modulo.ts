import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 11.º ano — "Sobre-endividamento". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "sobre-endividamento",
    title: "Sobre-endividamento",
    description: "Insolvência e onde pedir ajuda.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-plano-da-conceicao",
        type: "debt-strategy",
        title: "O plano da Conceição",
        instructions:
          "A Conceição deve 7900 € e consegue pagar 340 € por mês. Compara as duas estratégias na tabela e diz qual paga menos juros.",
        config: {
          debts: [
            { id: "loja", label: "Crédito da loja", balanceCents: 90000, annualRatePercent: 9, minPaymentCents: 4000 },
            { id: "cartao", label: "Cartão de crédito", balanceCents: 300000, annualRatePercent: 17, minPaymentCents: 9000 },
            { id: "pessoal", label: "Crédito pessoal", balanceCents: 400000, annualRatePercent: 10, minPaymentCents: 11000 },
          ],
          monthlyBudgetCents: 34000,
        },
      },
      {
        id: "atividade-ajuda-ou-piora",
        type: "classify",
        title: "Ajuda ou piora?",
        instructions: "Uma família já não consegue pagar tudo. Diz se cada decisão ajuda ou piora.",
        config: {
          categories: [
            { id: "ajuda", label: "Ajuda" },
            { id: "piora", label: "Piora" },
          ],
          items: [
            { id: "item-lista", label: "Fazer uma lista com todas as dívidas e taxas", correctCategoryId: "ajuda" },
            { id: "item-novo", label: "Pedir um crédito rápido para pagar o cartão", correctCategoryId: "piora" },
            { id: "item-race", label: "Marcar atendimento numa entidade da RACE", correctCategoryId: "ajuda" },
            { id: "item-cartas", label: "Deixar as cartas do banco por abrir", correctCategoryId: "piora" },
            { id: "item-adiantado", label: "Pagar 200 € adiantados a quem promete um empréstimo garantido", correctCategoryId: "piora" },
            { id: "item-familia", label: "Contar a situação em casa e rever as despesas", correctCategoryId: "ajuda" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Qual destes é um sinal de alerta?",
        options: [
          { id: "opt-a", label: "Ter um crédito à habitação em dia" },
          { id: "opt-b", label: "Guardar 50 € por mês" },
          { id: "opt-c", label: "Pedir um crédito para pagar outro" },
        ],
        correctOptionId: "opt-c",
        explanation: "A dívida não desaparece: muda de sítio e costuma crescer.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "O que acontece às pensões de alimentos em atraso numa insolvência pessoal?",
        options: [
          { id: "opt-a", label: "Continuam a ter de ser pagas" },
          { id: "opt-b", label: "São perdoadas no primeiro dia" },
          { id: "opt-c", label: "Passam para o banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "Há dívidas que o tribunal não perdoa, e esta é uma delas.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Só fica sobre-endividado quem gasta sem pensar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O desemprego, a doença ou um divórcio podem bastar.",
      },
    ],
  },
  moduloHtml,
);
