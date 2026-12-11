import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 4.º ano — "O talão de compra". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "o-talao-de-compra",
    title: "O talão de compra",
    description: "Para que serve e porque se guarda.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-esta-no-talao",
        type: "classify",
        title: "Está no talão?",
        instructions: "Diz se cada informação costuma aparecer num talão de compra.",
        config: {
          categories: [
            { id: "sim", label: "Aparece no talão" },
            { id: "nao", label: "Não aparece" },
          ],
          items: [
            { id: "item-loja", label: "O nome da loja", correctCategoryId: "sim" },
            { id: "item-amigo", label: "O nome do teu melhor amigo", correctCategoryId: "nao" },
            { id: "item-data", label: "A data da compra", correctCategoryId: "sim" },
            { id: "item-precos", label: "O preço de cada produto", correctCategoryId: "sim" },
            { id: "item-mochila", label: "A cor da tua mochila", correctCategoryId: "nao" },
            { id: "item-total", label: "O total pago", correctCategoryId: "sim" },
            { id: "item-tempo", label: "O tempo que vai fazer amanhã", correctCategoryId: "nao" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Para que serve o talão de compra?",
        options: [
          { id: "opt-a", label: "Para provar a compra, confirmar preços e poder trocar" },
          { id: "opt-b", label: "Para fazer desenhos" },
          { id: "opt-c", label: "Não serve para nada" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O talão é a prova da tua compra.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "No talão aparece o mesmo produto duas vezes, mas só compraste um. O que fazes?",
        options: [
          { id: "opt-a", label: "Nada, não faz mal" },
          { id: "opt-b", label: "Mostro o talão na caixa para corrigirem" },
          { id: "opt-c", label: "Deito o talão fora" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Enganos acontecem e o talão ajuda a corrigi-los.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Vale a pena guardar o talão de uma bicicleta nova.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Se avariar, o talão ajuda a pedir a reparação ou a troca.",
      },
    ],
  },
  moduloHtml,
);
