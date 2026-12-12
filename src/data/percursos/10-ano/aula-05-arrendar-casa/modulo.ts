import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 10.º ano — "Arrendar casa". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "arrendar-casa",
    title: "Arrendar casa",
    description: "Contrato, caução e renda.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-seguro-ou-perigoso",
        type: "classify",
        title: "Normal ou de fugir?",
        instructions: "O Gaspar anda à procura de casa. Avalia o que lhe dizem os senhorios.",
        config: {
          categories: [
            { id: "normal", label: "Normal" },
            { id: "fugir", label: "De fugir" },
          ],
          items: [
            { id: "item-contrato", label: "\"Leve o contrato e leia com calma\"", correctCategoryId: "normal" },
            { id: "item-transferir", label: "\"Transfira já a caução e depois mostro-lhe a casa\"", correctCategoryId: "fugir" },
            { id: "item-caucao", label: "\"A caução é de uma renda e é devolvida no fim\"", correctCategoryId: "normal" },
            { id: "item-sem-recibo", label: "\"Faço mais barato, mas sem contrato nem recibos\"", correctCategoryId: "fugir" },
            { id: "item-lista", label: "\"Vamos assinar uma lista do estado da casa\"", correctCategoryId: "normal" },
            { id: "item-estrangeiro", label: "\"Estou no estrangeiro, envio a chave pelo correio\"", correctCategoryId: "fugir" },
          ],
        },
      },
      {
        id: "atividade-contas-da-entrada",
        type: "match-pairs",
        title: "As contas da entrada",
        instructions:
          "A renda é de 400 €. No primeiro dia paga-se o primeiro mês, uma renda adiantada e uma caução de 400 €. Liga cada conta ao valor.",
        config: {
          pairs: [
            { id: "par-total", term: "Total no primeiro dia", definition: "1200 €" },
            { id: "par-volta", term: "O que é devolvido no fim, se estiver tudo bem", definition: "400 €" },
            { id: "par-maximo", term: "Caução máxima de duas rendas", definition: "800 €" },
            { id: "par-ano", term: "Rendas de um ano inteiro", definition: "4800 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Para que serve a caução?",
        options: [
          { id: "opt-a", label: "Para pagar o primeiro mês" },
          { id: "opt-b", label: "Para pagar o imposto do senhorio" },
          { id: "opt-c", label: "Para garantir estragos ou rendas em falta" },
        ],
        correctOptionId: "opt-c",
        explanation: "Se não houver estragos nem dívidas, deve ser devolvida no fim.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "O que protege melhor a tua caução?",
        options: [
          { id: "opt-a", label: "Fotografias e uma lista assinada no dia da entrada" },
          { id: "opt-b", label: "A palavra do senhorio" },
          { id: "opt-c", label: "Pintar a casa antes de sair" },
        ],
        correctOptionId: "opt-a",
        explanation: "Provam o que já estava estragado antes de lá viveres.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Se a renda for barata, não faz mal viver sem contrato.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Sem contrato tens poucas provas, não descontas a renda no IRS e perdes apoios.",
      },
    ],
  },
  moduloHtml,
);
