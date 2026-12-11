import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Aula 3 do 3.º ano — "Pagar e receber o troco". Texto em `modulo.html`.
 * Usa a atividade "coins" para a criança formar o troco certo.
 */
export const aula3: Module = buildModule(
  {
    id: "pagar-e-receber-o-troco",
    title: "Pagar e receber o troco",
    description: "Contar o troco numa compra.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-troco-caderno",
        type: "coins",
        title: "O troco do caderno",
        instructions:
          "Um caderno custa 1,30 € e pagaste com 2 €. És o vendedor: junta as moedas do troco que tens de devolver.",
        config: {
          targetCents: 70,
          denominationsCents: [5, 10, 20, 50, 100],
        },
      },
      {
        id: "atividade-troco-livro",
        type: "coins",
        title: "O troco do livro",
        instructions:
          "Um livro custa 6,40 € e pagaste com uma nota de 10 €. Junta as moedas do troco que vais receber.",
        config: {
          targetCents: 360,
          denominationsCents: [10, 20, 50, 100, 200],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Pagas uma maçã de 60 cêntimos com uma moeda de 1 €. Quanto recebes de troco?",
        options: [
          { id: "opt-a", label: "40 cêntimos" },
          { id: "opt-b", label: "60 cêntimos" },
          { id: "opt-c", label: "1,60 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! 1 € são 100 cêntimos, e 100 menos 60 dá 40 cêntimos.",
      },
      {
        id: "pergunta-3-2",
        type: "true-false",
        prompt: "Quando pagas exatamente o preço, não recebes troco.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Só há troco quando pagas mais do que o preço.",
      },
      {
        id: "pergunta-3-3",
        type: "multiple-choice",
        prompt: "Porque é que devemos confirmar o troco?",
        options: [
          { id: "opt-a", label: "Para ter a certeza de que recebemos o valor certo" },
          { id: "opt-b", label: "Porque os vendedores enganam sempre" },
          { id: "opt-c", label: "Não é preciso confirmar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Qualquer pessoa se pode enganar, e é mais fácil corrigir logo na loja.",
      },
    ],
  },
  moduloHtml,
);
