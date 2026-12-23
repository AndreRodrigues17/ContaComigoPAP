import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 6.º ano — "Barato ou bom?". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "barato-ou-bom",
    title: "Barato ou bom?",
    description: "Preço, qualidade e durabilidade.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-custo-por-mes",
        type: "compare-offers",
        title: "Quanto custa por mês de uso?",
        instructions:
          "Três pares de ténis, com preços e durações diferentes. Já dividimos o preço pelos meses que duram. Escolhe o que sai mais barato por mês de uso.",
        config: {
          productLabel: "Ténis (custo por mês de uso)",
          offers: [
            { id: "tenis-a", label: "Ténis A: 20 €, duram 4 meses", originalPriceCents: 500, discountPercent: 0 },
            { id: "tenis-b", label: "Ténis B: 60 €, duram 15 meses", originalPriceCents: 400, discountPercent: 0 },
            { id: "tenis-c", label: "Ténis C: 90 €, duram 15 meses", originalPriceCents: 600, discountPercent: 0 },
          ],
          bestOfferId: "tenis-b",
        },
      },
      {
        id: "atividade-preco-qualidade",
        type: "match-pairs",
        title: "As palavras da compra",
        instructions: "Liga cada palavra ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-preco", term: "Preço", definition: "O que pagas hoje" },
            { id: "par-qualidade", term: "Qualidade", definition: "Se o produto é bem feito e cumpre o que promete" },
            { id: "par-durabilidade", term: "Durabilidade", definition: "Quanto tempo o produto dura" },
            { id: "par-custo-uso", term: "Custo por tempo de uso", definition: "Preço a dividir pelo tempo de uso" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "Uma mochila de 35 € dura 5 anos. Quanto custa por ano?",
        options: [
          { id: "opt-a", label: "5 €" },
          { id: "opt-b", label: "7 €" },
          { id: "opt-c", label: "35 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "35 € a dividir por 5 anos dá 7 € por ano.",
      },
      {
        id: "pergunta-7-2",
        type: "true-false",
        prompt: "O produto mais caro é sempre o de melhor qualidade.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Às vezes paga-se só a marca.",
      },
      {
        id: "pergunta-7-3",
        type: "multiple-choice",
        prompt: "Para uma roupa que só vais usar numa festa, o que faz mais sentido?",
        options: [
          { id: "opt-a", label: "Uma opção mais barata, já que a usas pouco" },
          { id: "opt-b", label: "A mais cara da loja" },
          { id: "opt-c", label: "Comprar três iguais" },
        ],
        correctOptionId: "opt-a",
        explanation: "A durabilidade conta menos quando se usa poucas vezes.",
      },
    ],
  },
  moduloHtml,
);
