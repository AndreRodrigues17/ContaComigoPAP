import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 11.º ano — "Taxa de esforço". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "taxa-de-esforco",
    title: "Taxa de esforço",
    description: "Quanto do salário vai para pagar dívidas.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-calcular-esforco",
        type: "match-pairs",
        title: "Qual é a taxa de esforço?",
        instructions: "Soma as prestações, divide pelo rendimento líquido e liga cada família à percentagem.",
        config: {
          pairs: [
            { id: "par-25", term: "Ganha 1600 €. Paga 400 € de casa", definition: "25%" },
            { id: "par-35", term: "Ganha 2000 €. Paga 550 € de casa e 150 € de carro", definition: "35%" },
            { id: "par-48", term: "Ganha 1250 €. Paga 480 € de casa e 120 € de cartão", definition: "48%" },
            { id: "par-10", term: "Ganha 1100 €. Paga 110 € de crédito pessoal", definition: "10%" },
          ],
        },
      },
      {
        id: "atividade-sobe-ou-desce",
        type: "classify",
        title: "A taxa sobe ou desce?",
        instructions: "Diz o que acontece à taxa de esforço em cada situação.",
        config: {
          categories: [
            { id: "sobe", label: "Sobe" },
            { id: "desce", label: "Desce" },
          ],
          items: [
            { id: "item-euribor", label: "A Euribor sobe e o crédito tem taxa variável", correctCategoryId: "sobe" },
            { id: "item-aumento", label: "Um aumento de ordenado de 80 €", correctCategoryId: "desce" },
            { id: "item-desemprego", label: "Uma das pessoas fica sem trabalho", correctCategoryId: "sobe" },
            { id: "item-liquidar", label: "Acabar de pagar o carro", correctCategoryId: "desce" },
            { id: "item-telemovel", label: "Comprar um telemóvel em 24 prestações", correctCategoryId: "sobe" },
            { id: "item-spread", label: "Renegociar o spread para um valor mais baixo", correctCategoryId: "desce" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Ganhas 1500 € líquidos e pagas 450 € de prestações. Qual é a tua taxa de esforço?",
        options: [
          { id: "opt-a", label: "45%" },
          { id: "opt-b", label: "30%" },
          { id: "opt-c", label: "33%" },
        ],
        correctOptionId: "opt-b",
        explanation: "450 ÷ 1500 = 0,30, ou seja, 30%.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Uma família já paga 40% do rendimento em créditos. O que deve fazer primeiro?",
        options: [
          { id: "opt-a", label: "Pedir outro crédito para ter folga" },
          { id: "opt-b", label: "Deixar de pagar o mais pequeno" },
          { id: "opt-c", label: "Acabar com a dívida que tem a taxa mais alta" },
        ],
        correctOptionId: "opt-c",
        explanation: "Costuma ser o cartão. Baixa a taxa de esforço e poupa-se nos juros.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "A taxa de esforço só conta a prestação da casa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Contam todos os créditos: carro, cartão, crédito pessoal e casa.",
      },
    ],
  },
  moduloHtml,
);
