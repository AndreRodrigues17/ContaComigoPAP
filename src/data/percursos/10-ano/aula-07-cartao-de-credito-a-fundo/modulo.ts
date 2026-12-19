import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 10.º ano — "Cartão de crédito a fundo". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "cartao-de-credito-a-fundo",
    title: "Cartão de crédito a fundo",
    description: "TAEG e pagamento mínimo.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-um-mes-de-divida",
        type: "match-pairs",
        title: "Para onde vai o pagamento?",
        instructions:
          "Deves 800 € no cartão, com juros de 1,5% ao mês. Este mês pagas 40 €. Primeiro somam-se os juros e depois desconta-se o pagamento. Liga cada conta ao valor.",
        config: {
          pairs: [
            { id: "par-juros", term: "Juros deste mês", definition: "12 €" },
            { id: "par-baixa", term: "Parte do pagamento que baixa a dívida", definition: "28 €" },
            { id: "par-resta", term: "Dívida no fim do mês", definition: "772 €" },
            { id: "par-zero", term: "Quanto a dívida baixava se pagasses só 12 €", definition: "0 €" },
          ],
        },
      },
      {
        id: "atividade-escolher-pagamento",
        type: "compare-offers",
        title: "Quatro formas de pagar 1000 €",
        instructions:
          "A dívida é de 1000 €, com 1,4% ao mês. Cada opção mostra o total pago, já com juros. Escolhe a que fica mais barata.",
        config: {
          productLabel: "Dívida de 1000 € no cartão",
          offers: [
            { id: "minimo", label: "Mínimo de 5%: 67 meses", originalPriceCents: 134143, discountPercent: 0 },
            { id: "cem", label: "100 € por mês: 11 meses", originalPriceCents: 108493, discountPercent: 0 },
            { id: "cinquenta", label: "50 € por mês: 24 meses", originalPriceCents: 118149, discountPercent: 0 },
            { id: "tudo", label: "Tudo de uma vez, no fim do primeiro mês", originalPriceCents: 101400, discountPercent: 0 },
          ],
          bestOfferId: "tudo",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "Que taxa deves usar para comparar dois cartões de crédito?",
        options: [
          { id: "opt-a", label: "O plafond" },
          { id: "opt-b", label: "A TAEG" },
          { id: "opt-c", label: "O pagamento mínimo" },
        ],
        correctOptionId: "opt-b",
        explanation: "A TAEG junta juros, comissões e impostos num só número.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Porque é que pagar sempre o mínimo demora tanto?",
        options: [
          { id: "opt-a", label: "Porque o banco não aceita mais" },
          { id: "opt-b", label: "Porque a taxa sobe todos os meses" },
          { id: "opt-c", label: "Porque o mínimo vai descendo com a dívida" },
        ],
        correctOptionId: "opt-c",
        explanation: "Pagas cada vez menos, e os juros continuam a levar uma parte.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Quem paga o mínimo a tempo não paga juros.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Evita a multa por atraso, mas paga juros sobre tudo o que ficou por pagar.",
      },
    ],
  },
  moduloHtml,
);
