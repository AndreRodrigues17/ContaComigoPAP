import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 8.º ano — "O cartão de crédito". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "o-cartao-de-credito",
    title: "O cartão de crédito",
    description: "Plafond, período sem juros e pagamento mínimo.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cartao-da-catia",
        type: "match-pairs",
        title: "O extrato da Cátia",
        instructions:
          "A Cátia tem um plafond de 600 € e gastou 200 € este mês. O banco aceita um pagamento mínimo de 5%. Liga cada palavra ao valor.",
        config: {
          pairs: [
            { id: "par-plafond", term: "Plafond", definition: "600 €" },
            { id: "par-divida", term: "Valor em dívida", definition: "200 €" },
            { id: "par-disponivel", term: "O que ainda pode usar", definition: "400 €" },
            { id: "par-minimo", term: "Pagamento mínimo", definition: "10 €" },
            { id: "par-juros", term: "Juros se pagar tudo a tempo", definition: "0 €" },
          ],
        },
      },
      {
        id: "atividade-como-pagar-extrato",
        type: "compare-offers",
        title: "Três formas de pagar 400 €",
        instructions:
          "O Edgar deve 400 € no cartão, com juros de 1,5% ao mês. O preço mostrado é o total que paga até acabar a dívida. Escolhe a forma mais barata.",
        config: {
          productLabel: "Dívida de 400 € no cartão de crédito",
          offers: [
            { id: "minimo", label: "Pagar 20 € por mês (24 meses)", originalPriceCents: 47067, discountPercent: 0 },
            { id: "cem", label: "Pagar 100 € por mês (5 meses)", originalPriceCents: 40932, discountPercent: 0 },
            { id: "tudo", label: "Pagar tudo na data do extrato", originalPriceCents: 40000, discountPercent: 0 },
          ],
          bestOfferId: "tudo",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Um cartão tem 800 € de plafond e já foram gastos 350 €. Quanto ainda se pode usar?",
        options: [
          { id: "opt-a", label: "350 €" },
          { id: "opt-b", label: "450 €" },
          { id: "opt-c", label: "1150 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "800 € − 350 € = 450 €.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "Como se usa um cartão de crédito sem pagar juros das compras?",
        options: [
          { id: "opt-a", label: "Pagando todos os meses o mínimo" },
          { id: "opt-b", label: "Levantando dinheiro com ele" },
          { id: "opt-c", label: "Pagando 100% do extrato até à data limite" },
        ],
        correctOptionId: "opt-c",
        explanation: "Dentro do período sem juros, quem paga tudo devolve só o que gastou.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "O plafond é dinheiro que o banco te oferece.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. É dinheiro emprestado, que tem de ser devolvido.",
      },
    ],
  },
  moduloHtml,
);
