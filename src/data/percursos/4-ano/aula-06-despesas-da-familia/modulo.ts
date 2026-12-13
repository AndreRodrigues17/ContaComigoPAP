import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 4.º ano — "Despesas da família". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "despesas-da-familia",
    title: "Despesas da família",
    description: "Casa, comida, luz, água e transportes.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tipo-de-despesa",
        type: "classify",
        title: "Que despesa é esta?",
        instructions: "Coloca cada despesa no grupo certo: casa, comida ou transportes.",
        config: {
          categories: [
            { id: "casa", label: "Casa" },
            { id: "comida", label: "Comida" },
            { id: "transportes", label: "Transportes" },
          ],
          items: [
            { id: "item-renda", label: "Renda da casa", correctCategoryId: "casa" },
            { id: "item-supermercado", label: "Compras no supermercado", correctCategoryId: "comida" },
            { id: "item-passe", label: "Passe do autocarro", correctCategoryId: "transportes" },
            { id: "item-luz", label: "Conta da luz", correctCategoryId: "casa" },
            { id: "item-pao", label: "Pão da padaria", correctCategoryId: "comida" },
            { id: "item-combustivel", label: "Combustível do carro", correctCategoryId: "transportes" },
            { id: "item-agua", label: "Conta da água", correctCategoryId: "casa" },
            { id: "item-fruta", label: "Fruta da mercearia", correctCategoryId: "comida" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "O que é uma despesa?",
        options: [
          { id: "opt-a", label: "Dinheiro que entra em casa" },
          { id: "opt-b", label: "Dinheiro que sai para pagar alguma coisa" },
          { id: "opt-c", label: "Dinheiro guardado no mealheiro" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Despesa é o dinheiro gasto a pagar alguma coisa.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Uma família gasta 300 € em comida e 50 € em transportes. Quanto gasta ao todo nestas duas coisas?",
        options: [
          { id: "opt-a", label: "250 €" },
          { id: "opt-b", label: "350 €" },
          { id: "opt-c", label: "800 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 300 € mais 50 € dá 350 €.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "A luz e a água de casa são de graça.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! A luz e a água pagam-se, normalmente todos os meses.",
      },
    ],
  },
  moduloHtml,
);
