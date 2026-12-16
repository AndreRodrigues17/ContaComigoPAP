import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 7.º ano — "Tipos de conta". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "tipos-de-conta",
    title: "Tipos de conta",
    description: "Conta à ordem, conta a prazo e serviços mínimos bancários.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-conta-escolher",
        type: "classify",
        title: "Que conta escolhias?",
        instructions: "Escolhe a conta que melhor serve cada pessoa.",
        config: {
          categories: [
            { id: "ordem", label: "À ordem" },
            { id: "prazo", label: "A prazo" },
            { id: "minimos", label: "Serviços mínimos" },
          ],
          items: [
            { id: "item-poupar-ano", label: "Quer guardar 500 € durante um ano e ganhar juros", correctCategoryId: "prazo" },
            { id: "item-varios-produtos", label: "Faz muitas transferências e tem conta em dois bancos", correctCategoryId: "ordem" },
            { id: "item-so-essencial", label: "Só tem uma conta, usa o essencial e quer pagar o mínimo", correctCategoryId: "minimos" },
            { id: "item-sem-mexer", label: "Não precisa deste dinheiro nos próximos 12 meses", correctCategoryId: "prazo" },
            { id: "item-custo-lei", label: "Procura uma conta com um custo máximo fixado na lei", correctCategoryId: "minimos" },
          ],
        },
      },
      {
        id: "atividade-comparar-custos",
        type: "compare-offers",
        title: "Quanto custa a conta por ano?",
        instructions:
          "Três bancos (valores de exemplo). O preço mostrado é a soma da manutenção e do cartão num ano. Escolhe a conta mais barata.",
        config: {
          productLabel: "Conta à ordem (custo por ano)",
          offers: [
            { id: "banco-a", label: "Banco A: 5 € por mês, cartão grátis", originalPriceCents: 6000, discountPercent: 0 },
            { id: "banco-b", label: "Banco B: 2 € por mês, cartão a 18 € por ano", originalPriceCents: 4200, discountPercent: 0 },
            { id: "banco-c", label: "Banco C: sem manutenção, cartão a 45 € por ano", originalPriceCents: 4500, discountPercent: 0 },
          ],
          bestOfferId: "banco-b",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "Em que conta deve cair o salário e de onde devem sair as compras do mês?",
        options: [
          { id: "opt-a", label: "Numa conta à ordem" },
          { id: "opt-b", label: "Num depósito a prazo" },
          { id: "opt-c", label: "Em nenhuma, só em dinheiro vivo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Na conta à ordem o dinheiro está sempre disponível para pagamentos.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Uma conta cobra 4,50 € por mês de manutenção. Quanto custa por ano?",
        options: [
          { id: "opt-a", label: "45 €" },
          { id: "opt-b", label: "54 €" },
          { id: "opt-c", label: "60 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "4,50 € × 12 meses = 54 €.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Os serviços mínimos bancários incluem um cartão de débito.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Incluem o essencial: conta, cartão de débito, levantamentos e pagamentos.",
      },
    ],
  },
  moduloHtml,
);
