import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 4.º ano — "Leve 3, pague 2". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "leve-3-pague-2",
    title: "“Leve 3, pague 2”",
    description: "Promoções: são sempre boas?",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-boa-promocao-ou-armadilha",
        type: "classify",
        title: "Boa promoção ou armadilha?",
        instructions: "Para cada situação, decide se a promoção ajuda a poupar ou se é uma armadilha.",
        config: {
          categories: [
            { id: "boa", label: "Boa promoção" },
            { id: "armadilha", label: "Armadilha" },
          ],
          items: [
            { id: "item-iogurtes", label: "Leve 3, pague 2 em iogurtes que a família come todos os dias", correctCategoryId: "boa" },
            { id: "item-sumo-novo", label: "Leve 3, pague 2 num sumo que ninguém provou", correctCategoryId: "armadilha" },
            { id: "item-casaco", label: "Metade do preço num casaco de que precisas para o inverno", correctCategoryId: "boa" },
            { id: "item-etiqueta", label: "Comprar só porque tem uma etiqueta vermelha de promoção", correctCategoryId: "armadilha" },
            { id: "item-cadernos", label: "Desconto em cadernos antes do início das aulas", correctCategoryId: "boa" },
            { id: "item-mais-caro", label: "Produto com desconto que continua mais caro do que noutra loja", correctCategoryId: "armadilha" },
          ],
        },
      },
      {
        id: "atividade-preco-final",
        type: "compare-offers",
        title: "Qual fica mais barato?",
        instructions: "O mesmo estojo está em três lojas, algumas com desconto. Escolhe a loja onde pagas menos no fim.",
        config: {
          productLabel: "Estojo escolar",
          offers: [
            { id: "loja-a", label: "Loja A (metade do preço)", originalPriceCents: 800, discountPercent: 50 },
            { id: "loja-b", label: "Loja B (sem desconto)", originalPriceCents: 350, discountPercent: 0 },
            { id: "loja-c", label: "Loja C (com desconto)", originalPriceCents: 500, discountPercent: 20 },
          ],
          bestOfferId: "loja-b",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "Um jogo custa 12 € e está a metade do preço. Quanto pagas?",
        options: [
          { id: "opt-a", label: "6 €" },
          { id: "opt-b", label: "10 €" },
          { id: "opt-c", label: "24 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Metade de 12 € é 6 €.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Quando é que o \"leve 3, pague 2\" compensa?",
        options: [
          { id: "opt-a", label: "Sempre" },
          { id: "opt-b", label: "Quando vais mesmo usar as três coisas" },
          { id: "opt-c", label: "Nunca" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Se só precisavas de uma, acabas por gastar mais do que querias.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Um produto com desconto é sempre o mais barato.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Compara sempre o preço final: outro produto sem desconto pode ser mais barato.",
      },
    ],
  },
  moduloHtml,
);
