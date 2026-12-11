import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 5.º ano — "Para que serve o dinheiro". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "para-que-serve-o-dinheiro",
    title: "Para que serve o dinheiro",
    description: "Trocar, medir o valor das coisas e guardar.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tres-funcoes",
        type: "classify",
        title: "Qual é a função?",
        instructions: "Em cada situação, o dinheiro está a ser usado para trocar, para medir o valor ou para guardar?",
        config: {
          categories: [
            { id: "trocar", label: "Trocar" },
            { id: "medir", label: "Medir o valor" },
            { id: "guardar", label: "Guardar" },
          ],
          items: [
            { id: "item-pagar-lanche", label: "Pagar o lanche no bar da escola", correctCategoryId: "trocar" },
            { id: "item-comparar-precos", label: "Ver que um jogo custa o dobro de outro", correctCategoryId: "medir" },
            { id: "item-mealheiro", label: "Pôr a prenda de anos no mealheiro para o verão", correctCategoryId: "guardar" },
            { id: "item-vender-livros", label: "Vender livros antigos e comprar uma bola", correctCategoryId: "trocar" },
            { id: "item-etiqueta", label: "Ler na etiqueta quanto vale uma mochila", correctCategoryId: "medir" },
            { id: "item-conta-poupanca", label: "Deixar dinheiro no banco para daqui a um ano", correctCategoryId: "guardar" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Quais são as três funções do dinheiro?",
        options: [
          { id: "opt-a", label: "Trocar, medir o valor e guardar" },
          { id: "opt-b", label: "Comer, vestir e brincar" },
          { id: "opt-c", label: "Ganhar, perder e emprestar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O dinheiro serve para trocar, medir o valor das coisas e guardar valor.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Uma bicicleta custa 150 € e uma sandes 2 €. A bicicleta vale o mesmo que quantas sandes?",
        options: [
          { id: "opt-a", label: "50" },
          { id: "opt-b", label: "75" },
          { id: "opt-c", label: "300" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 150 a dividir por 2 dá 75. É o dinheiro a medir o valor.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Se o dinheiro se estragasse como a fruta, seria difícil poupar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! É por o dinheiro guardar valor que podemos poupar para mais tarde.",
      },
    ],
  },
  moduloHtml,
);
