import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 5.º ano — "Pedir emprestado custa". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "pedir-emprestado-custa",
    title: "Pedir emprestado custa",
    description: "Os juros de um empréstimo, de forma simples.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-pronto-ou-prestacoes",
        type: "installments",
        title: "A pronto ou em prestações?",
        instructions: "Compara as duas formas de pagar a bicicleta e escolhe a que sai mais barata no total.",
        config: {
          productLabel: "Bicicleta",
          cashPriceCents: 20000,
          installmentsCount: 12,
          installmentAmountCents: 1800,
        },
      },
      {
        id: "atividade-palavras-do-credito",
        type: "match-pairs",
        title: "As palavras do crédito",
        instructions: "Liga cada palavra ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-emprestimo", term: "Empréstimo", definition: "Dinheiro recebido agora e devolvido mais tarde" },
            { id: "par-juros", term: "Juros", definition: "O preço de usar dinheiro emprestado" },
            { id: "par-prestacao", term: "Prestação", definition: "Parte do valor paga em cada mês" },
            { id: "par-pronto", term: "A pronto", definition: "Pagar tudo de uma só vez" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Pedes 100 € emprestados com juros de 10%. Quanto tens de devolver?",
        options: [
          { id: "opt-a", label: "90 €" },
          { id: "opt-b", label: "100 €" },
          { id: "opt-c", label: "110 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "Certo! 10% de 100 € são 10 €, por isso devolves 110 €.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "Um telemóvel custa 10 prestações de 25 €. Quanto pagas no total?",
        options: [
          { id: "opt-a", label: "35 €" },
          { id: "opt-b", label: "250 €" },
          { id: "opt-c", label: "2500 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 10 vezes 25 € dá 250 €.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Pagar em prestações sai quase sempre mais caro do que pagar a pronto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Os juros fazem o total subir.",
      },
    ],
  },
  moduloHtml,
);
