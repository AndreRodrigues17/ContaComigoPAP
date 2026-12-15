import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 6.º ano — "Porque é que os preços sobem". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "porque-e-que-os-precos-sobem",
    title: "Porque é que os preços sobem",
    description: "A inflação com exemplos do dia a dia.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cesto-de-precos",
        type: "price-change",
        title: "O cesto de compras",
        instructions:
          "Compara o preço destes produtos em dois anos (valores de exemplo). Depois responde: o cesto ficou mais caro?",
        config: {
          yearThen: 2015,
          yearNow: 2025,
          products: [
            { id: "produto-leite", label: "Litro de leite", priceThenCents: 60, priceNowCents: 90 },
            { id: "produto-pao", label: "Pão", priceThenCents: 12, priceNowCents: 20 },
            { id: "produto-cinema", label: "Bilhete de cinema", priceThenCents: 600, priceNowCents: 750 },
            { id: "produto-gelado", label: "Gelado", priceThenCents: 150, priceNowCents: 200 },
          ],
          fixedAmountCents: 1000,
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "O que é a inflação?",
        options: [
          { id: "opt-a", label: "A subida geral dos preços ao longo do tempo" },
          { id: "opt-b", label: "Um desconto nas lojas" },
          { id: "opt-c", label: "Os juros de um depósito" },
        ],
        correctOptionId: "opt-a",
        explanation: "A maioria dos preços sobe ao mesmo tempo.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Um gelado passou de 1,50 € para 2 €. Quanto subiu?",
        options: [
          { id: "opt-a", label: "0,50 €" },
          { id: "opt-b", label: "1 €" },
          { id: "opt-c", label: "3,50 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "2 € − 1,50 € = 0,50 €.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Com inflação, os mesmos 10 € compram mais coisas do que antes.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Compram menos: o dinheiro perde poder de compra.",
      },
    ],
  },
  moduloHtml,
);
