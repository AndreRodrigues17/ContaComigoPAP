import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 11.º ano — "Central de Responsabilidades de Crédito". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "central-de-responsabilidades-de-credito",
    title: "Central de Responsabilidades de Crédito",
    description: "O mapa das dívidas de cada pessoa.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-aparece-no-mapa",
        type: "classify",
        title: "Aparece no mapa?",
        instructions: "Diz o que deve aparecer no mapa de créditos do Hermano.",
        config: {
          categories: [
            { id: "aparece", label: "Aparece" },
            { id: "nao-aparece", label: "Não aparece" },
          ],
          items: [
            { id: "item-casa", label: "Crédito da casa, sempre pago a tempo", correctCategoryId: "aparece" },
            { id: "item-cartao", label: "Cartão de crédito com limite de 2000 €, nunca usado", correctCategoryId: "aparece" },
            { id: "item-amigo", label: "30 € que deve a um amigo", correctCategoryId: "nao-aparece" },
            { id: "item-fiador", label: "Crédito do irmão, de que é fiador", correctCategoryId: "aparece" },
            { id: "item-poupanca", label: "Depósito a prazo de 5000 €", correctCategoryId: "nao-aparece" },
            { id: "item-atraso", label: "Crédito pessoal com duas prestações em atraso", correctCategoryId: "aparece" },
          ],
        },
      },
      {
        id: "atividade-ler-o-mapa",
        type: "match-pairs",
        title: "Lê o mapa da Palmira",
        instructions:
          "O mapa mostra: casa, 82 000 € em dívida; carro, 4500 €, dos quais 300 € em atraso; cartão, 0 € usados e 1500 € de limite livre. Liga cada pergunta à resposta.",
        config: {
          pairs: [
            { id: "par-total", term: "Quanto deve ao todo?", definition: "86 500 €" },
            { id: "par-atraso", term: "Quanto está em incumprimento?", definition: "300 €" },
            { id: "par-potencial", term: "Quanto pode ainda vir a dever no cartão?", definition: "1500 €" },
            { id: "par-primeiro", term: "O que deve resolver primeiro?", definition: "O atraso do carro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Quanto custa pedir o teu mapa no site do Banco de Portugal?",
        options: [
          { id: "opt-a", label: "50 €" },
          { id: "opt-b", label: "É gratuito" },
          { id: "opt-c", label: "Depende das tuas dívidas" },
        ],
        correctOptionId: "opt-b",
        explanation: "Se um site te pedir dinheiro para o obteres, desconfia.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Encontras no mapa um crédito que nunca pediste. O que fazes?",
        options: [
          { id: "opt-a", label: "Ignoras, deve ser engano" },
          { id: "opt-b", label: "Pagas para ele desaparecer" },
          { id: "opt-c", label: "Contactas quem o comunicou e apresentas queixa à polícia" },
        ],
        correctOptionId: "opt-c",
        explanation: "Pode ser um erro ou alguém a usar a tua identidade. Nos dois casos, age depressa.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Só aparece neste mapa quem tem dívidas em atraso.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Aparece quem tem crédito, mesmo que pague sempre a tempo.",
      },
    ],
  },
  moduloHtml,
);
