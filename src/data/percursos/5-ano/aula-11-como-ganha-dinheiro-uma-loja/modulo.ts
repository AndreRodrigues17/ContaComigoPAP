import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 5.º ano — "Como ganha dinheiro uma loja". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "como-ganha-dinheiro-uma-loja",
    title: "Como ganha dinheiro uma loja",
    description: "Comprar a um preço, vender a outro: o lucro.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-margens",
        type: "match-pairs",
        title: "Qual é a margem?",
        instructions: "Liga cada produto à margem que a loja ganha (preço de venda menos preço de custo).",
        config: {
          pairs: [
            { id: "par-caneta", term: "Caneta: compra a 1 €, vende a 1,50 €", definition: "Margem de 0,50 €" },
            { id: "par-caderno", term: "Caderno: compra a 2 €, vende a 3 €", definition: "Margem de 1 €" },
            { id: "par-mochila", term: "Mochila: compra a 15 €, vende a 25 €", definition: "Margem de 10 €" },
            { id: "par-livro", term: "Livro: compra a 8 €, vende a 12 €", definition: "Margem de 4 €" },
          ],
        },
      },
      {
        id: "atividade-receita-ou-despesa-loja",
        type: "classify",
        title: "Entra ou sai da loja?",
        instructions: "Para a papelaria, diz se cada coisa é dinheiro que entra ou dinheiro que sai.",
        config: {
          categories: [
            { id: "entra", label: "Entra" },
            { id: "sai", label: "Sai" },
          ],
          items: [
            { id: "item-venda-cadernos", label: "Vender cadernos aos clientes", correctCategoryId: "entra" },
            { id: "item-salarios", label: "Pagar os salários dos funcionários", correctCategoryId: "sai" },
            { id: "item-renda", label: "Pagar a renda da loja", correctCategoryId: "sai" },
            { id: "item-venda-jornais", label: "Vender jornais e revistas", correctCategoryId: "entra" },
            { id: "item-fornecedor", label: "Comprar canetas ao fornecedor", correctCategoryId: "sai" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "O que é o lucro?",
        options: [
          { id: "opt-a", label: "O que sobra depois de pagar todas as despesas" },
          { id: "opt-b", label: "Todo o dinheiro que entra na caixa" },
          { id: "opt-c", label: "O preço de custo dos produtos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Lucro é o que fica depois de pagar tudo.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Gastas 6 € em ingredientes e vendes limonada por 10 €. Qual é o lucro?",
        options: [
          { id: "opt-a", label: "4 €" },
          { id: "opt-b", label: "6 €" },
          { id: "opt-c", label: "16 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! 10 € − 6 € = 4 €.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Se as despesas forem maiores do que o que se ganha com as vendas, a loja tem prejuízo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Gasta mais do que ganha, e isso é prejuízo.",
      },
    ],
  },
  moduloHtml,
);
