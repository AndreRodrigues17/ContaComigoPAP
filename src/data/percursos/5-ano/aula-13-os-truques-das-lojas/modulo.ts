import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 5.º ano — "Os truques das lojas". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "os-truques-das-lojas",
    title: "Os truques das lojas",
    description: "Prateleiras, zona das caixas e preços acabados em ,99.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-truque-ou-defesa",
        type: "classify",
        title: "Truque ou defesa?",
        instructions: "Diz se cada coisa é um truque da loja para venderes mais ou uma forma de te defenderes.",
        config: {
          categories: [
            { id: "truque", label: "Truque da loja" },
            { id: "defesa", label: "Defesa do cliente" },
          ],
          items: [
            { id: "item-olhos", label: "Pôr os produtos mais caros à altura dos olhos", correctCategoryId: "truque" },
            { id: "item-lista", label: "Levar uma lista de compras", correctCategoryId: "defesa" },
            { id: "item-caixas", label: "Pôr chocolates junto às caixas", correctCategoryId: "truque" },
            { id: "item-baixo", label: "Olhar para as prateleiras de cima e de baixo", correctCategoryId: "defesa" },
            { id: "item-99", label: "Preços acabados em ,99", correctCategoryId: "truque" },
            { id: "item-arredondar", label: "Arredondar os preços para cima", correctCategoryId: "defesa" },
            { id: "item-fundo", label: "Pôr o leite e o pão no fundo da loja", correctCategoryId: "truque" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Porque é que o leite costuma estar no fundo do supermercado?",
        options: [
          { id: "opt-a", label: "Para passares por muitos outros produtos até lá chegar" },
          { id: "opt-b", label: "Porque o leite precisa de estar longe da porta" },
          { id: "opt-c", label: "É por acaso" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Quanto mais produtos vês, mais hipóteses há de comprares algo a mais.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "Quanto falta a 4,99 € para chegar aos 5 €?",
        options: [
          { id: "opt-a", label: "1 cêntimo" },
          { id: "opt-b", label: "1 €" },
          { id: "opt-c", label: "99 cêntimos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! 4,99 € é praticamente 5 €.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Os produtos mais baratos estão sempre à altura dos olhos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! À altura dos olhos costumam estar os mais caros.",
      },
    ],
  },
  moduloHtml,
);
