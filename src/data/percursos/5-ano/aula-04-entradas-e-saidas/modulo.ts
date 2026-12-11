import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 5.º ano — "Entradas e saídas". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "entradas-e-saidas",
    title: "Entradas e saídas",
    description: "Os movimentos de uma conta.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-extrato-do-mes",
        type: "balance",
        title: "O extrato do mês",
        instructions:
          "Este é o extrato da conta da Sara num mês, que começou com 0 €. Diz se cada movimento é uma receita (entrada) ou uma despesa (saída) e calcula o saldo final.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-semanada", label: "Semanada do mês", amountCents: 2000, correctType: "receita" },
            { id: "mov-livro", label: "Compra de um livro", amountCents: 800, correctType: "despesa" },
            { id: "mov-avo", label: "Transferência da avó", amountCents: 1500, correctType: "receita" },
            { id: "mov-cinema", label: "Bilhete de cinema", amountCents: 600, correctType: "despesa" },
            { id: "mov-levantamento", label: "Levantamento no multibanco", amountCents: 1000, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Qual destes movimentos é uma entrada na conta?",
        options: [
          { id: "opt-a", label: "Uma compra com cartão" },
          { id: "opt-b", label: "Uma transferência recebida" },
          { id: "opt-c", label: "Um levantamento no multibanco" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Uma transferência recebida faz o saldo subir.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "Saldo inicial 10 €, entradas 30 €, saídas 15 €. Qual é o saldo final?",
        options: [
          { id: "opt-a", label: "25 €" },
          { id: "opt-b", label: "35 €" },
          { id: "opt-c", label: "55 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! 10 € + 30 € − 15 € = 25 €.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "Se vires no extrato uma compra que não fizeste, deves avisar logo um adulto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Pode ser um engano ou alguém a usar a conta sem autorização.",
      },
    ],
  },
  moduloHtml,
);
