import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 4.º ano — "Despesas que se repetem". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "despesas-que-se-repetem",
    title: "Despesas que se repetem",
    description: "Fixas e variáveis, de forma simples.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-fixa-ou-variavel",
        type: "classify",
        title: "Fixa ou variável?",
        instructions: "Diz se cada despesa custa sempre o mesmo (fixa) ou se muda de mês para mês (variável).",
        config: {
          categories: [
            { id: "fixa", label: "Fixa" },
            { id: "variavel", label: "Variável" },
          ],
          items: [
            { id: "item-renda", label: "Renda da casa", correctCategoryId: "fixa" },
            { id: "item-supermercado", label: "Compras do supermercado", correctCategoryId: "variavel" },
            { id: "item-natacao", label: "Mensalidade da natação", correctCategoryId: "fixa" },
            { id: "item-luz", label: "Conta da luz", correctCategoryId: "variavel" },
            { id: "item-passe", label: "Passe mensal do autocarro", correctCategoryId: "fixa" },
            { id: "item-combustivel", label: "Combustível do carro", correctCategoryId: "variavel" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "Qual destas é uma despesa fixa?",
        options: [
          { id: "opt-a", label: "A mensalidade da escola de música" },
          { id: "opt-b", label: "As compras do supermercado" },
          { id: "opt-c", label: "A conta da luz" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! A mensalidade custa o mesmo todos os meses.",
      },
      {
        id: "pergunta-7-2",
        type: "true-false",
        prompt: "A conta da luz pode ser mais alta no inverno do que no verão.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! É uma despesa variável: no inverno usa-se mais luz e aquecimento.",
      },
      {
        id: "pergunta-7-3",
        type: "multiple-choice",
        prompt: "Que tipo de despesa é mais fácil de baixar no dia a dia?",
        options: [
          { id: "opt-a", label: "As fixas" },
          { id: "opt-b", label: "As variáveis" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Gastar menos luz ou comprar com lista baixa as despesas variáveis.",
      },
    ],
  },
  moduloHtml,
);
