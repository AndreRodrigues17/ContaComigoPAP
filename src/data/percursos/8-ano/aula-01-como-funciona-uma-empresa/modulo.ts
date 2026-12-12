import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 8.º ano — "Como funciona uma empresa". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "como-funciona-uma-empresa",
    title: "Como funciona uma empresa",
    description: "Receitas, custos e lucro.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-receita-ou-custo",
        type: "classify",
        title: "Receita, custo fixo ou custo variável?",
        instructions: "Arruma os valores da padaria da Custódia.",
        config: {
          categories: [
            { id: "receita", label: "Receita" },
            { id: "fixo", label: "Custo fixo" },
            { id: "variavel", label: "Custo variável" },
          ],
          items: [
            { id: "item-renda", label: "Renda da loja", correctCategoryId: "fixo" },
            { id: "item-farinha", label: "Farinha e fermento", correctCategoryId: "variavel" },
            { id: "item-pao", label: "Venda de pão ao balcão", correctCategoryId: "receita" },
            { id: "item-seguro", label: "Seguro da loja", correctCategoryId: "fixo" },
            { id: "item-sacos", label: "Sacos de papel para o pão", correctCategoryId: "variavel" },
            { id: "item-restaurante", label: "Encomenda paga por um restaurante", correctCategoryId: "receita" },
          ],
        },
      },
      {
        id: "atividade-resultado-do-mes",
        type: "balance",
        title: "O resultado de julho",
        instructions:
          "Diz se cada valor entra (receita) ou sai (despesa) e calcula o resultado do mês da padaria. A conta começa do zero.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-balcao", label: "Vendas ao balcão", amountCents: 720000, correctType: "receita" },
            { id: "mov-encomendas", label: "Encomendas de restaurantes", amountCents: 230000, correctType: "receita" },
            { id: "mov-salarios", label: "Salários", amountCents: 420000, correctType: "despesa" },
            { id: "mov-renda", label: "Renda e seguro", amountCents: 130000, correctType: "despesa" },
            { id: "mov-ingredientes", label: "Ingredientes e sacos", amountCents: 280000, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Uma empresa teve 12 000 € de receitas, 7000 € de custos fixos e 4200 € de custos variáveis. Qual foi o resultado?",
        options: [
          { id: "opt-a", label: "800 € de lucro" },
          { id: "opt-b", label: "5000 € de lucro" },
          { id: "opt-c", label: "800 € de prejuízo" },
        ],
        correctOptionId: "opt-a",
        explanation: "12 000 − 7000 − 4200 = 800 €. É positivo, por isso é lucro.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "A padaria fecha 15 dias para férias. Que custo continua a pagar na mesma?",
        options: [
          { id: "opt-a", label: "A farinha" },
          { id: "opt-b", label: "Os sacos de papel" },
          { id: "opt-c", label: "A renda" },
        ],
        correctOptionId: "opt-c",
        explanation: "A renda é um custo fixo: paga-se mesmo sem vender nada.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Uma empresa que vende muito tem sempre lucro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Se os custos forem maiores do que as receitas, há prejuízo.",
      },
    ],
  },
  moduloHtml,
);
