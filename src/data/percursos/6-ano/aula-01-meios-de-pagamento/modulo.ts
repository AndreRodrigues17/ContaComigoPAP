import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 6.º ano — "Meios de pagamento". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "meios-de-pagamento",
    title: "Meios de pagamento",
    description: "Numerário, cartão, MB WAY e transferência.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-meio-de-pagamento",
        type: "match-pairs",
        title: "Cada meio no seu lugar",
        instructions: "Liga cada meio de pagamento à situação em que é mais usado.",
        config: {
          pairs: [
            { id: "par-numerario", term: "Numerário", definition: "Pagar um gelado na praia com uma moeda" },
            { id: "par-debito", term: "Cartão de débito", definition: "Pagar as compras no supermercado" },
            { id: "par-mbway", term: "MB WAY", definition: "Enviar a tua parte do jantar a uma amiga pelo telemóvel" },
            { id: "par-transferencia", term: "Transferência", definition: "Pagar a quota do clube para o IBAN dele" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Que meio de pagamento não deixa registo no extrato?",
        options: [
          { id: "opt-a", label: "O numerário" },
          { id: "opt-b", label: "O cartão de débito" },
          { id: "opt-c", label: "A transferência" },
        ],
        correctOptionId: "opt-a",
        explanation: "As moedas e notas não deixam registo, por isso convém anotar esses gastos.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Para enviar dinheiro com o MB WAY, o que precisas de saber da outra pessoa?",
        options: [
          { id: "opt-a", label: "O número de telemóvel" },
          { id: "opt-b", label: "O PIN do cartão" },
          { id: "opt-c", label: "A morada" },
        ],
        correctOptionId: "opt-a",
        explanation: "Basta o número de telemóvel. Nunca precisas do PIN de ninguém.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Com os pagamentos digitais é mais fácil gastar sem dar por isso.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Como não vês o dinheiro a sair, convém ir vendo o saldo.",
      },
    ],
  },
  moduloHtml,
);
