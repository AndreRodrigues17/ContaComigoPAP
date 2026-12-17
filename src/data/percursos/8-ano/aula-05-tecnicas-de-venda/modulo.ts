import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 8.º ano — "Técnicas de venda". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "tecnicas-de-venda",
    title: "Técnicas de venda",
    description: "Urgência, escassez e preço de referência.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-tecnica",
        type: "classify",
        title: "Que técnica é esta?",
        instructions: "Lê cada frase e escolhe a técnica de venda.",
        config: {
          categories: [
            { id: "urgencia", label: "Urgência" },
            { id: "escassez", label: "Escassez" },
            { id: "referencia", label: "Preço de referência" },
            { id: "social", label: "Prova social" },
          ],
          items: [
            { id: "item-meia-noite", label: "\"Só até à meia-noite!\"", correctCategoryId: "urgencia" },
            { id: "item-tres", label: "\"Restam 3 em stock\"", correctCategoryId: "escassez" },
            { id: "item-antes", label: "\"Valor: 200 €. Para ti: 79 €\"", correctCategoryId: "referencia" },
            { id: "item-clientes", label: "\"Mais de 10 000 clientes satisfeitos\"", correctCategoryId: "social" },
            { id: "item-limitada", label: "\"Edição limitada a 500 pares\"", correctCategoryId: "escassez" },
            { id: "item-relogio", label: "Um relógio a contar 10 minutos", correctCategoryId: "urgencia" },
          ],
        },
      },
      {
        id: "atividade-portes-gratis",
        type: "compare-offers",
        title: "Portes grátis compensam?",
        instructions:
          "A Rute só precisa de um livro de 22 €. Vê quanto gasta ao todo em cada opção e escolhe a que custa menos.",
        config: {
          productLabel: "O livro de 22 €",
          offers: [
            { id: "juntar", label: "Juntar 13 € de extras e ter portes grátis", originalPriceCents: 3500, discountPercent: 0 },
            { id: "portes", label: "Comprar só o livro e pagar 4 € de portes", originalPriceCents: 2600, discountPercent: 0 },
            { id: "expresso", label: "Comprar só o livro com entrega rápida, a 7 €", originalPriceCents: 2900, discountPercent: 0 },
          ],
          bestOfferId: "portes",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Um site mostra um relógio a contar para trás. Qual é a melhor reação?",
        options: [
          { id: "opt-a", label: "Comprar antes que acabe" },
          { id: "opt-b", label: "Comprar dois, por segurança" },
          { id: "opt-c", label: "Comparar noutra loja antes de decidir" },
        ],
        correctOptionId: "opt-c",
        explanation: "O relógio serve para não comparares. Se a compra valer a pena, continua a valer depois de pensares.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Uma loja põe um relógio de 300 € ao lado de um de 90 €. Para quê?",
        options: [
          { id: "opt-a", label: "Para o de 90 € parecer barato" },
          { id: "opt-b", label: "Para cumprir a lei" },
          { id: "opt-c", label: "Para gastar menos luz na montra" },
        ],
        correctOptionId: "opt-a",
        explanation: "O de 300 € serve de preço de referência: ao lado dele, 90 € parece pouco.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Um produto com muitas estrelas é sempre bom, porque as opiniões são todas verdadeiras.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Há opiniões compradas ou inventadas. Lê várias, incluindo as más.",
      },
    ],
  },
  moduloHtml,
);
