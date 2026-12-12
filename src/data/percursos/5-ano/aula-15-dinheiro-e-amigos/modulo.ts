import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 5.º ano — "Dinheiro e amigos". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "dinheiro-e-amigos",
    title: "Dinheiro e amigos",
    description: "Pressão do grupo e empréstimos entre amigos.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-pressao-ou-decisao",
        type: "classify",
        title: "Boa decisão ou pressão do grupo?",
        instructions: "Lê cada situação e diz se é uma boa decisão ou se a pessoa cedeu à pressão do grupo.",
        config: {
          categories: [
            { id: "boa", label: "Boa decisão" },
            { id: "pressao", label: "Cedeu à pressão" },
          ],
          items: [
            { id: "item-tenis", label: "Gastou as poupanças nuns ténis só porque todos tinham", correctCategoryId: "pressao" },
            { id: "item-piquenique", label: "Propôs um piquenique em vez de irem às compras", correctCategoryId: "boa" },
            { id: "item-nao-posso", label: "Disse \"agora não posso, estou a poupar\"", correctCategoryId: "boa" },
            { id: "item-jogo", label: "Comprou um jogo de que nem gosta para não ficar de fora", correctCategoryId: "pressao" },
            { id: "item-data", label: "Emprestou 2 € e combinou o dia da devolução", correctCategoryId: "boa" },
            { id: "item-tudo", label: "Emprestou todo o dinheiro do lanche porque o amigo insistiu", correctCategoryId: "pressao" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "O que é a pressão do grupo?",
        options: [
          { id: "opt-a", label: "Sentir que temos de fazer o mesmo que os amigos para sermos aceites" },
          { id: "opt-b", label: "Um tipo de juro" },
          { id: "opt-c", label: "Uma regra da escola" },
        ],
        correctOptionId: "opt-a",
        explanation: "Queremos ser aceites, e isso pode levar-nos a gastar sem precisar.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "Um amigo pede-te dinheiro emprestado. Qual é a melhor atitude?",
        options: [
          { id: "opt-a", label: "Emprestar só o que não te faz falta e combinar a devolução" },
          { id: "opt-b", label: "Dar todas as tuas poupanças" },
          { id: "opt-c", label: "Emprestar e nunca falar do assunto" },
        ],
        correctOptionId: "opt-a",
        explanation: "Com um valor pequeno e uma data combinada, proteges o teu dinheiro e a amizade.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Dizer \"não\" a uma compra cara faz com que se percam sempre os amigos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Os bons amigos gostam de ti pelo que és, não pelo que compras.",
      },
    ],
  },
  moduloHtml,
);
