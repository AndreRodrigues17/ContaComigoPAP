import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 8.º ano — "Comprar a prestações". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "comprar-a-prestacoes",
    title: "Comprar a prestações",
    description: "Quanto custa mesmo pagar aos poucos.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-portatil-da-vania",
        type: "installments",
        title: "O portátil da Vânia",
        instructions: "Calcula o total das prestações, compara com o preço a pronto e escolhe a opção mais barata.",
        config: {
          productLabel: "Portátil",
          cashPriceCents: 60000,
          installmentsCount: 12,
          installmentAmountCents: 5500,
        },
      },
      {
        id: "atividade-ler-o-anuncio",
        type: "match-pairs",
        title: "Lê o anúncio",
        instructions:
          "Um sofá custa 900 € a pronto. A crédito, paga-se 100 € de entrada e 10 prestações de 84 €, com TAN de 10,8% e TAEG de 11,3%. Liga cada palavra ao número.",
        config: {
          pairs: [
            { id: "par-entrada", term: "Entrada", definition: "100 €" },
            { id: "par-total", term: "Total pago com o crédito", definition: "940 €" },
            { id: "par-extra", term: "Custo a mais do que a pronto", definition: "40 €" },
            { id: "par-tan", term: "Taxa que conta só os juros", definition: "10,8%" },
            { id: "par-taeg", term: "Taxa que conta todos os custos", definition: "11,3%" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "Uma bicicleta paga-se com 50 € de entrada e 8 prestações de 40 €. Quanto custa ao todo?",
        options: [
          { id: "opt-a", label: "320 €" },
          { id: "opt-b", label: "370 €" },
          { id: "opt-c", label: "400 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "8 × 40 € = 320 €, e 320 € + 50 € = 370 €.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Que taxa deves usar para comparar dois créditos?",
        options: [
          { id: "opt-a", label: "A TAEG" },
          { id: "opt-b", label: "A TAN" },
          { id: "opt-c", label: "A TANB" },
        ],
        correctOptionId: "opt-a",
        explanation: "A TAEG junta os juros, as comissões e os outros custos obrigatórios.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Um crédito com TAN de 0% nunca tem custos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Pode haver comissões, e essas só aparecem na TAEG.",
      },
    ],
  },
  moduloHtml,
);
