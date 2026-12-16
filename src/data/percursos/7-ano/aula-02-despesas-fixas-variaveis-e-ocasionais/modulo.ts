import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 7.º ano — "Despesas fixas, variáveis e ocasionais". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "despesas-fixas-variaveis-e-ocasionais",
    title: "Despesas fixas, variáveis e ocasionais",
    description: "Prever as despesas que só aparecem uma vez por ano.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tipo-de-despesa",
        type: "classify",
        title: "Fixa, variável ou ocasional?",
        instructions: "Diz que tipo de despesa é cada uma.",
        config: {
          categories: [
            { id: "fixa", label: "Fixa" },
            { id: "variavel", label: "Variável" },
            { id: "ocasional", label: "Ocasional" },
          ],
          items: [
            { id: "item-renda", label: "Renda da casa", correctCategoryId: "fixa" },
            { id: "item-luz", label: "Conta da eletricidade", correctCategoryId: "variavel" },
            { id: "item-seguro", label: "Seguro do carro, pago uma vez por ano", correctCategoryId: "ocasional" },
            { id: "item-supermercado", label: "Compras do supermercado", correctCategoryId: "variavel" },
            { id: "item-internet", label: "Mensalidade da internet", correctCategoryId: "fixa" },
            { id: "item-natal", label: "Prendas de Natal", correctCategoryId: "ocasional" },
            { id: "item-avaria", label: "Arranjo da máquina de lavar", correctCategoryId: "ocasional" },
          ],
        },
      },
      {
        id: "atividade-dividir-por-doze",
        type: "goals-plan",
        title: "Dividir por 12",
        instructions:
          "Estas despesas aparecem uma vez por ano. Calcula quanto a família tem de guardar por mês para cada uma.",
        config: {
          goals: [
            { id: "anual-seguro", term: "curto", label: "Seguro do carro", targetCents: 36000, months: 12 },
            { id: "anual-material", term: "curto", label: "Material escolar", targetCents: 18000, months: 12 },
            { id: "anual-natal", term: "curto", label: "Prendas de Natal", targetCents: 12000, months: 12 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Uma despesa de 240 € aparece uma vez por ano. Quanto se deve guardar por mês?",
        options: [
          { id: "opt-a", label: "12 €" },
          { id: "opt-b", label: "20 €" },
          { id: "opt-c", label: "24 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "240 € a dividir por 12 meses dá 20 €.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Porque é que a conta da água é uma despesa variável?",
        options: [
          { id: "opt-a", label: "Porque há todos os meses, mas o valor muda com o consumo" },
          { id: "opt-b", label: "Porque só aparece uma vez por ano" },
          { id: "opt-c", label: "Porque custa sempre o mesmo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Quem gasta mais água paga mais.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Nenhuma despesa ocasional se consegue prever.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O seguro, o Natal e o material escolar chegam todos os anos.",
      },
    ],
  },
  moduloHtml,
);
