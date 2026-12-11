import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 3.º ano — "As moedas e notas do euro". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "moedas-e-notas-do-euro",
    title: "As moedas e notas do euro",
    description: "Reconhecer valores e juntar quantias.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-moeda-ou-nota",
        type: "classify",
        title: "Moeda ou nota?",
        instructions: "Diz se cada valor existe como moeda ou como nota.",
        config: {
          categories: [
            { id: "moeda", label: "Moeda" },
            { id: "nota", label: "Nota" },
          ],
          items: [
            { id: "item-2-euros", label: "2 €", correctCategoryId: "moeda" },
            { id: "item-5-euros", label: "5 €", correctCategoryId: "nota" },
            { id: "item-50-centimos", label: "50 cêntimos", correctCategoryId: "moeda" },
            { id: "item-20-euros", label: "20 €", correctCategoryId: "nota" },
            { id: "item-1-euro", label: "1 €", correctCategoryId: "moeda" },
            { id: "item-10-euros", label: "10 €", correctCategoryId: "nota" },
          ],
        },
      },
      {
        id: "atividade-formar-quantia",
        type: "coins",
        title: "Junta 2,85 €",
        instructions: "Clica nas moedas até teres exatamente 2,85 €. Podes usar cada moeda as vezes que quiseres.",
        config: {
          targetCents: 285,
          denominationsCents: [1, 2, 5, 10, 20, 50, 100, 200],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Quantos cêntimos tem 1 €?",
        options: [
          { id: "opt-a", label: "10 cêntimos" },
          { id: "opt-b", label: "50 cêntimos" },
          { id: "opt-c", label: "100 cêntimos" },
        ],
        correctOptionId: "opt-c",
        explanation: "Certo! 1 € são 100 cêntimos.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Quanto dá uma moeda de 2 € mais uma moeda de 50 cêntimos?",
        options: [
          { id: "opt-a", label: "2,50 €" },
          { id: "opt-b", label: "2,05 €" },
          { id: "opt-c", label: "52 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! 2 € e mais 50 cêntimos são 2,50 €.",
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
        explanation: "Falso! O 1 € é sempre uma moeda. A nota mais pequena é a de 5 €.",
      },
    ],
  },
  moduloHtml,
);
