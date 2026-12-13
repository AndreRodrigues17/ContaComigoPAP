import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 4.º ano — "Formas de pagar". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "formas-de-pagar",
    title: "Formas de pagar",
    description: "Dinheiro, cartão e telemóvel.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-ve-se-ou-nao",
        type: "classify",
        title: "Vê-se o dinheiro a sair?",
        instructions: "Em cada forma de pagar, vês o dinheiro a sair da carteira ou ele sai da conta do banco sem se ver?",
        config: {
          categories: [
            { id: "ve-se", label: "Vejo o dinheiro a sair" },
            { id: "nao-se-ve", label: "Sai da conta, sem se ver" },
          ],
          items: [
            { id: "item-moedas", label: "Pagar com moedas", correctCategoryId: "ve-se" },
            { id: "item-cartao", label: "Pagar com cartão", correctCategoryId: "nao-se-ve" },
            { id: "item-nota", label: "Pagar com uma nota de 5 €", correctCategoryId: "ve-se" },
            { id: "item-telemovel", label: "Pagar com o telemóvel", correctCategoryId: "nao-se-ve" },
            { id: "item-troco", label: "Receber troco em moedas", correctCategoryId: "ve-se" },
            { id: "item-app", label: "Enviar dinheiro a um amigo por uma aplicação", correctCategoryId: "nao-se-ve" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Como se chama pagar com moedas e notas?",
        options: [
          { id: "opt-a", label: "Pagar em numerário" },
          { id: "opt-b", label: "Pagar a crédito" },
          { id: "opt-c", label: "Pagar online" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Numerário é o dinheiro em mão: moedas e notas.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Quando se paga com cartão, de onde sai o dinheiro?",
        options: [
          { id: "opt-a", label: "Do próprio cartão, que tem dinheiro infinito" },
          { id: "opt-b", label: "Da conta no banco a que o cartão está ligado" },
          { id: "opt-c", label: "Da loja" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! O cartão usa o dinheiro que está na conta bancária.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Com cartão é mais fácil gastar sem dar conta, porque não se vê o dinheiro a sair.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Por isso é importante ir vendo quanto dinheiro ainda há na conta.",
      },
    ],
  },
  moduloHtml,
);
