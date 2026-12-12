import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 10.º ano — "Carro ou transportes". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "carro-ou-transportes",
    title: "Carro ou transportes",
    description: "Combustível, seguro, impostos e manutenção.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-um-ano-a-andar",
        type: "compare-offers",
        title: "Um ano a ir trabalhar",
        instructions:
          "O Lourenço tem um emprego a 15 km de casa. Cada opção mostra o custo de um ano (valores de exemplo). Escolhe a mais barata.",
        config: {
          productLabel: "Deslocações de um ano",
          offers: [
            { id: "carro", label: "Carro: seguro, impostos, combustível e oficina", originalPriceCents: 220000, discountPercent: 0 },
            { id: "boleia", label: "Boleia de um colega: 70 € por mês", originalPriceCents: 84000, discountPercent: 0 },
            { id: "passe", label: "Passe a 40 € por mês, mais 15 € de táxi", originalPriceCents: 66000, discountPercent: 0 },
            { id: "scooter", label: "Scooter: seguro, combustível e oficina", originalPriceCents: 98000, discountPercent: 0 },
          ],
          bestOfferId: "passe",
        },
      },
      {
        id: "atividade-parado-ou-a-andar",
        type: "classify",
        title: "Parado ou a andar?",
        instructions: "Que custos pagas mesmo que o carro fique na garagem?",
        config: {
          categories: [
            { id: "parado", label: "Mesmo parado" },
            { id: "andar", label: "Só se andar" },
          ],
          items: [
            { id: "item-seguro", label: "Seguro obrigatório", correctCategoryId: "parado" },
            { id: "item-portagens", label: "Portagens", correctCategoryId: "andar" },
            { id: "item-iuc", label: "Imposto único de circulação", correctCategoryId: "parado" },
            { id: "item-gasolina", label: "Gasolina", correctCategoryId: "andar" },
            { id: "item-desvalorizacao", label: "Perda de valor com a idade", correctCategoryId: "parado" },
            { id: "item-parquimetro", label: "Parquímetro no centro da cidade", correctCategoryId: "andar" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Um carro gasta 6 litros aos 100 km e o litro custa 1,70 €. Quanto custa fazer 500 km?",
        options: [
          { id: "opt-a", label: "51 €" },
          { id: "opt-b", label: "30 €" },
          { id: "opt-c", label: "85 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "São 5 × 6 = 30 litros, e 30 × 1,70 € = 51 €.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Compraste um carro por 6000 € e vendeste-o 4 anos depois por 3600 €. Quanto perdeu por ano?",
        options: [
          { id: "opt-a", label: "2400 €" },
          { id: "opt-b", label: "600 €" },
          { id: "opt-c", label: "900 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Perdeu 2400 € em 4 anos, ou seja, 600 € por ano.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "Um carro oferecido não custa nada.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Continuas a pagar seguro, imposto, inspeção, combustível e oficina.",
      },
    ],
  },
  moduloHtml,
);
