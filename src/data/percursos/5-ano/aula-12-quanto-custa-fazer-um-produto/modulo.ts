import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 5.º ano — "Quanto custa fazer um produto". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "quanto-custa-fazer-um-produto",
    title: "Quanto custa fazer um produto",
    description: "Material, tempo e preço final.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tipo-de-custo",
        type: "classify",
        title: "Que custo é?",
        instructions: "Para uma pastelaria que faz bolos, diz se cada custo é material, trabalho ou outro custo.",
        config: {
          categories: [
            { id: "material", label: "Material" },
            { id: "trabalho", label: "Trabalho" },
            { id: "outros", label: "Outros custos" },
          ],
          items: [
            { id: "item-farinha", label: "Farinha e açúcar", correctCategoryId: "material" },
            { id: "item-pasteleiro", label: "Salário do pasteleiro", correctCategoryId: "trabalho" },
            { id: "item-gas", label: "Gás do forno", correctCategoryId: "outros" },
            { id: "item-ovos", label: "Ovos e manteiga", correctCategoryId: "material" },
            { id: "item-caixas", label: "Caixas para levar os bolos", correctCategoryId: "outros" },
            { id: "item-horas", label: "Horas a decorar os bolos", correctCategoryId: "trabalho" },
            { id: "item-renda", label: "Renda da pastelaria", correctCategoryId: "outros" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Uma pulseira leva 0,80 € de material e 0,20 € de embalagem. Qual é o custo, sem contar o trabalho?",
        options: [
          { id: "opt-a", label: "0,60 €" },
          { id: "opt-b", label: "1 €" },
          { id: "opt-c", label: "3 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 0,80 € + 0,20 € = 1 €. O preço de venda tem de ser maior.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Porque é que um produto feito à mão costuma ser mais caro?",
        options: [
          { id: "opt-a", label: "Porque dá muitas horas de trabalho" },
          { id: "opt-b", label: "Porque não leva material" },
          { id: "opt-c", label: "Porque é sempre pior" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! O tempo de quem faz o produto também tem de ser pago.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "O transporte de um produto até à loja também faz parte do seu custo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Alguém tem de pagar o camião, o combustível e o motorista.",
      },
    ],
  },
  moduloHtml,
);
