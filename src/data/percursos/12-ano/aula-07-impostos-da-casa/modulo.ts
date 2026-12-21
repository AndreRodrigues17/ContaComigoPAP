import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 12.º ano — "Impostos da casa". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "impostos-da-casa",
    title: "Impostos da casa",
    description: "IMI, IMT e Imposto do Selo.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-imt-selo-ou-imi",
        type: "classify",
        title: "IMT, Selo ou IMI?",
        instructions: "Diz de que imposto fala cada frase.",
        config: {
          categories: [
            { id: "imt", label: "IMT" },
            { id: "selo", label: "Imposto do Selo" },
            { id: "imi", label: "IMI" },
          ],
          items: [
            { id: "item-ano", label: "Paga-se todos os anos, enquanto a casa for tua", correctCategoryId: "imi" },
            { id: "item-escaloes", label: "Paga-se na compra e tem escalões", correctCategoryId: "imt" },
            { id: "item-08", label: "São 0,8% do valor, na compra", correctCategoryId: "selo" },
            { id: "item-camara", label: "A câmara escolhe a taxa, entre 0,3% e 0,45%", correctCategoryId: "imi" },
            { id: "item-emprestimo", label: "Também se paga sobre o crédito à habitação", correctCategoryId: "selo" },
          ],
        },
      },
      {
        id: "atividade-contas-da-casa",
        type: "match-pairs",
        title: "Faz as contas aos impostos",
        instructions: "Calcula cada imposto e liga-o ao valor.",
        config: {
          pairs: [
            { id: "par-selo", term: "Imposto do Selo de uma casa de 150 000 € (0,8%)", definition: "1200 €" },
            { id: "par-imi", term: "IMI de um ano, com valor patrimonial de 80 000 € e taxa de 0,3%", definition: "240 €" },
            { id: "par-prestacao", term: "IMI de 360 € por ano: quanto se paga em maio?", definition: "180 €" },
            { id: "par-jovem", term: "IMT de um jovem de 27 anos, na primeira casa, de 190 000 €", definition: "0 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "O IMI calcula-se sobre que valor?",
        options: [
          { id: "opt-a", label: "O valor patrimonial tributário" },
          { id: "opt-b", label: "O preço do anúncio" },
          { id: "opt-c", label: "O valor que falta pagar ao banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "Está na caderneta predial, que podes ver no Portal das Finanças.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Vais comprar casa com 40 anos. Quando precisas do dinheiro para o IMT e o Selo?",
        options: [
          { id: "opt-a", label: "Um ano depois" },
          { id: "opt-b", label: "Até ao dia da escritura" },
          { id: "opt-c", label: "Quando acabares de pagar o crédito" },
        ],
        correctOptionId: "opt-b",
        explanation: "Junta-os à entrada quando fizeres o plano de poupança.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Quem arrenda uma casa é que paga o IMI dela.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Quem paga é o proprietário.",
      },
    ],
  },
  moduloHtml,
);
