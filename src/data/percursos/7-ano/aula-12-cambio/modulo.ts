import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 7.º ano — "Câmbio". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "cambio",
    title: "Câmbio",
    description: "Trocar euros por outras moedas.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-converter-moedas",
        type: "match-pairs",
        title: "Quanto dá?",
        instructions:
          "Usa 1 € = 1,25 dólares e 1 € = 0,80 libras. Multiplica ou divide e liga cada valor ao resultado.",
        config: {
          pairs: [
            { id: "par-20-eur-usd", term: "20 € em dólares", definition: "25 dólares" },
            { id: "par-50-usd-eur", term: "50 dólares em euros", definition: "40 €" },
            { id: "par-100-eur-gbp", term: "100 € em libras", definition: "80 libras" },
            { id: "par-40-gbp-eur", term: "40 libras em euros", definition: "50 €" },
          ],
        },
      },
      {
        id: "atividade-melhor-forma-de-pagar",
        type: "compare-offers",
        title: "Como pagar o hotel?",
        instructions:
          "O hotel da Íris custa 100 dólares, que pela taxa do exemplo são 80 €. Cada forma de pagar tem o seu custo (valores de exemplo). Escolhe a que fica mais barata em euros.",
        config: {
          productLabel: "Hotel de 100 dólares (custo total em euros)",
          offers: [
            { id: "casa-de-cambio", label: "Trocar dinheiro no aeroporto", originalPriceCents: 9000, discountPercent: 0 },
            { id: "pagar-em-euros", label: "Cartão, a pagar em euros no terminal", originalPriceCents: 8600, discountPercent: 0 },
            { id: "pagar-em-dolares", label: "Cartão, a pagar em dólares (comissão de 3%)", originalPriceCents: 8240, discountPercent: 0 },
          ],
          bestOfferId: "pagar-em-dolares",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Com 1 € = 1,25 dólares, quantos dólares recebes por 60 €?",
        options: [
          { id: "opt-a", label: "48 dólares" },
          { id: "opt-b", label: "61,25 dólares" },
          { id: "opt-c", label: "75 dólares" },
        ],
        correctOptionId: "opt-c",
        explanation: "De euros para dólares multiplica-se: 60 × 1,25 = 75.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Com 1 € = 0,80 libras, quantos euros custa um bilhete de 16 libras?",
        options: [
          { id: "opt-a", label: "12,80 €" },
          { id: "opt-b", label: "20 €" },
          { id: "opt-c", label: "16,80 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "De libras para euros divide-se: 16 ÷ 0,80 = 20 €.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "A taxa de câmbio entre o euro e o dólar é sempre a mesma.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. As taxas de câmbio mudam todos os dias.",
      },
    ],
  },
  moduloHtml,
);
