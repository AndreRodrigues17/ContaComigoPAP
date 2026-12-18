import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 9.º ano — "BCE e Banco de Portugal". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "bce-e-banco-de-portugal",
    title: "BCE e Banco de Portugal",
    description: "Estabilidade de preços e taxas de juro.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-quando-o-bce-sobe",
        type: "classify",
        title: "O BCE subiu as taxas. E agora?",
        instructions: "Diz o que tende a acontecer a cada coisa quando as taxas de juro sobem.",
        config: {
          categories: [
            { id: "sobe", label: "Tende a subir" },
            { id: "desce", label: "Tende a descer" },
          ],
          items: [
            { id: "item-prestacao", label: "A prestação da casa com taxa variável", correctCategoryId: "sobe" },
            { id: "item-emprestimos", label: "O número de empréstimos pedidos", correctCategoryId: "desce" },
            { id: "item-depositos", label: "Os juros dos depósitos novos", correctCategoryId: "sobe" },
            { id: "item-consumo", label: "As compras a crédito", correctCategoryId: "desce" },
            { id: "item-inflacao", label: "A inflação, ao fim de algum tempo", correctCategoryId: "desce" },
          ],
        },
      },
      {
        id: "atividade-quem-faz-o-que-euro",
        type: "match-pairs",
        title: "Quem é quem no euro",
        instructions: "Liga cada nome ao que é ou ao que faz.",
        config: {
          pairs: [
            { id: "par-bce", term: "Banco Central Europeu", definition: "Decide as taxas de juro do euro" },
            { id: "par-bdp", term: "Banco de Portugal", definition: "Vigia os bancos portugueses" },
            { id: "par-euribor", term: "Euribor", definition: "Taxa usada em muitos créditos à habitação" },
            { id: "par-meta", term: "Meta do BCE", definition: "Inflação perto de 2% ao ano" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "A inflação está muito alta. O que costuma fazer o BCE?",
        options: [
          { id: "opt-a", label: "Descer as taxas de juro" },
          { id: "opt-b", label: "Subir as taxas de juro" },
          { id: "opt-c", label: "Baixar o IVA" },
        ],
        correctOptionId: "opt-b",
        explanation: "Com o crédito mais caro gasta-se menos, e os preços abrandam. O IVA é decidido por cada país.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "A prestação passou de 370 € para 422 €. Quanto se paga a mais por ano?",
        options: [
          { id: "opt-a", label: "52 €" },
          { id: "opt-b", label: "422 €" },
          { id: "opt-c", label: "624 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "São 52 € a mais por mês, e 52 × 12 = 624 €.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "As decisões do BCE só interessam aos bancos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Mudam as prestações das casas, os juros dos depósitos e até o emprego.",
      },
    ],
  },
  moduloHtml,
);
