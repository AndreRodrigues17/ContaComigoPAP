import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 3.º ano — "Ir às compras com uma lista". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "ir-as-compras-com-uma-lista",
    title: "Ir às compras com uma lista",
    description: "Planear antes de sair de casa.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-na-lista-ou-impulso",
        type: "classify",
        title: "Está na lista?",
        instructions:
          "A lista diz: pão, leite, maçãs e arroz. Para cada coisa, decide se está na lista ou se seria uma compra por impulso.",
        config: {
          categories: [
            { id: "lista", label: "Está na lista" },
            { id: "impulso", label: "Compra por impulso" },
          ],
          items: [
            { id: "item-pao", label: "Pão", correctCategoryId: "lista" },
            { id: "item-chocolate", label: "Chocolate ao pé da caixa", correctCategoryId: "impulso" },
            { id: "item-leite", label: "Leite", correctCategoryId: "lista" },
            { id: "item-brinquedo", label: "Brinquedo na prateleira", correctCategoryId: "impulso" },
            { id: "item-macas", label: "Maçãs", correctCategoryId: "lista" },
            { id: "item-pastilhas", label: "Pastilhas elásticas", correctCategoryId: "impulso" },
            { id: "item-arroz", label: "Arroz", correctCategoryId: "lista" },
          ],
        },
      },
      {
        id: "atividade-compras-com-6-euros",
        type: "budget-choice",
        title: "A lista cabe nos 6 €?",
        instructions:
          "Tens 6 € para as compras. Escolhe primeiro as coisas da lista (pão, leite, maçãs e arroz) e vê se ainda sobra para mais alguma coisa.",
        config: {
          budgetCents: 600,
          items: [
            { id: "compra-pao", label: "Pão", priceCents: 120 },
            { id: "compra-leite", label: "Leite", priceCents: 90 },
            { id: "compra-macas", label: "Maçãs", priceCents: 200 },
            { id: "compra-arroz", label: "Arroz", priceCents: 110 },
            { id: "compra-chocolate", label: "Chocolate", priceCents: 150 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Quando se deve fazer a lista de compras?",
        options: [
          { id: "opt-a", label: "Antes de sair de casa" },
          { id: "opt-b", label: "Já dentro do supermercado" },
          { id: "opt-c", label: "Depois de pagar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! A lista faz-se em casa, a ver o que falta.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "O que é comprar por impulso?",
        options: [
          { id: "opt-a", label: "Comprar o que está na lista" },
          { id: "opt-b", label: "Comprar uma coisa sem ter pensado nisso antes" },
          { id: "opt-c", label: "Comprar com cartão" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! É comprar só porque apeteceu naquele momento, sem ter planeado.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "Os doces e os brinquedos estão perto das caixas por acaso.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Estão lá de propósito, para os vermos enquanto esperamos e os comprarmos sem pensar.",
      },
    ],
  },
  moduloHtml,
);
