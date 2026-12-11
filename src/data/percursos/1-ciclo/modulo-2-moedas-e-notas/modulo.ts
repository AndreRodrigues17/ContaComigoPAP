import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 2 do 1.º Ciclo — "Moedas e notas". Texto em `modulo.html`. */
export const modulo2: Module = buildModule(
  {
    id: "moedas-e-notas",
    title: "Moedas e notas",
    description: "Conhece as moedas e notas de euro e aprende a contar quantias.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-formar-quantia",
        type: "coins",
        title: "Forma a quantia pedida",
        instructions:
          "Clica nas moedas e notas até formares o valor pedido. Podes clicar quantas vezes quiseres em cada uma.",
        config: {
          targetCents: 150,
          denominationsCents: [1, 2, 5, 10, 20, 50, 100, 200],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Qual destas é uma moeda de euro?",
        options: [
          { id: "opt-a", label: "3 cêntimos" },
          { id: "opt-b", label: "50 cêntimos" },
          { id: "opt-c", label: "15 cêntimos" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Existem moedas de 1, 2, 5, 10, 20 e 50 cêntimos, além das moedas de 1 € e 2 €.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Qual destes valores é maior?",
        options: [
          { id: "opt-a", label: "Uma nota de 10 €" },
          { id: "opt-b", label: "Uma moeda de 2 €" },
          { id: "opt-c", label: "Uma moeda de 50 cêntimos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Boa! Uma nota de 10 € vale mais do que uma moeda de 2 €.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Existe uma nota de 1 €.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Não existe nota de 1 €, só moeda. As notas mais pequenas do dia a dia começam nos 5 €.",
      },
      {
        id: "pergunta-2-4",
        type: "multiple-choice",
        prompt: "Pagas um gelado de 2 € com uma nota de 5 €. Quanto troco recebes?",
        options: [
          { id: "opt-a", label: "1 €" },
          { id: "opt-b", label: "3 €" },
          { id: "opt-c", label: "7 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 5 € menos 2 € são 3 € de troco.",
      },
    ],
  },
  moduloHtml,
);
