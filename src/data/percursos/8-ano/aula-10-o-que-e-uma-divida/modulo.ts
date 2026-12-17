import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 8.º ano — "O que é uma dívida". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "o-que-e-uma-divida",
    title: "O que é uma dívida",
    description: "Capital, juros e prazo.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-partes-da-divida",
        type: "match-pairs",
        title: "As palavras da dívida",
        instructions: "Liga cada palavra ao que quer dizer.",
        config: {
          pairs: [
            { id: "par-capital", term: "Capital", definition: "O dinheiro que se pediu" },
            { id: "par-juros", term: "Juros", definition: "O preço do dinheiro emprestado" },
            { id: "par-prazo", term: "Prazo", definition: "O tempo para devolver tudo" },
            { id: "par-credor", term: "Credor", definition: "Quem emprestou" },
            { id: "par-devedor", term: "Devedor", definition: "Quem tem de pagar" },
            { id: "par-mora", term: "Juros de mora", definition: "O que se paga a mais por atraso" },
          ],
        },
      },
      {
        id: "atividade-que-prazo",
        type: "compare-offers",
        title: "Que prazo sai mais barato?",
        instructions:
          "A Simone pede 1000 € a 10% ao ano. O preço mostrado é o total que devolve em cada prazo. Escolhe o que custa menos no total.",
        config: {
          productLabel: "Empréstimo de 1000 €",
          offers: [
            { id: "meses-36", label: "36 meses: 32,27 € por mês", originalPriceCents: 116172, discountPercent: 0 },
            { id: "meses-24", label: "24 meses: 46,14 € por mês", originalPriceCents: 110736, discountPercent: 0 },
            { id: "meses-12", label: "12 meses: 87,92 € por mês", originalPriceCents: 105504, discountPercent: 0 },
          ],
          bestOfferId: "meses-12",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Pediste 500 € e vais pagar 10 prestações de 54 €. Quanto pagas de juros?",
        options: [
          { id: "opt-a", label: "40 €" },
          { id: "opt-b", label: "54 €" },
          { id: "opt-c", label: "540 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "10 × 54 € = 540 €. Os juros são 540 € − 500 € = 40 €.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "O que acontece se aumentares o prazo de um empréstimo, com a mesma taxa?",
        options: [
          { id: "opt-a", label: "A prestação sobe e os juros descem" },
          { id: "opt-b", label: "A prestação desce e os juros totais sobem" },
          { id: "opt-c", label: "Não muda nada" },
        ],
        correctOptionId: "opt-b",
        explanation: "Pagas menos por mês, mas ficas com o dinheiro emprestado mais tempo.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Se achas que vais falhar uma prestação, deves falar com o banco antes da data.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Antes do atraso é mais fácil combinar uma solução.",
      },
    ],
  },
  moduloHtml,
);
