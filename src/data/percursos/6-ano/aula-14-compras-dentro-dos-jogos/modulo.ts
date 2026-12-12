import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 6.º ano — "Compras dentro dos jogos". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "compras-dentro-dos-jogos",
    title: "Compras dentro dos jogos",
    description: "Moedas virtuais, caixas-surpresa e subscrições.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-gemas-em-euros",
        type: "match-pairs",
        title: "Quanto é em euros?",
        instructions: "Neste jogo, 100 gemas custam 1 €. Liga cada compra ao seu preço em euros.",
        config: {
          pairs: [
            { id: "par-chapeu", term: "Chapéu: 250 gemas", definition: "2,50 €" },
            { id: "par-roupa", term: "Roupa: 800 gemas", definition: "8 €" },
            { id: "par-espada", term: "Espada: 1200 gemas", definition: "12 €" },
            { id: "par-personagem", term: "Personagem: 2000 gemas", definition: "20 €" },
          ],
        },
      },
      {
        id: "atividade-tipo-de-compra-no-jogo",
        type: "classify",
        title: "Que tipo de compra é?",
        instructions: "Diz se cada situação é uma moeda virtual, uma caixa-surpresa ou uma subscrição.",
        config: {
          categories: [
            { id: "moeda", label: "Moeda virtual" },
            { id: "caixa", label: "Caixa-surpresa" },
            { id: "subscricao", label: "Subscrição" },
          ],
          items: [
            { id: "item-diamantes", label: "Trocar 5 € por 500 diamantes", correctCategoryId: "moeda" },
            { id: "item-mensal", label: "Pagar 5 € todos os meses para ter vantagens", correctCategoryId: "subscricao" },
            { id: "item-pacote", label: "Pagar 2 € por um pacote sem saber o que traz", correctCategoryId: "caixa" },
            { id: "item-gratis", label: "Mês grátis que depois passa a pago", correctCategoryId: "subscricao" },
            { id: "item-sorte", label: "Abrir um cofre que pode ter uma personagem rara", correctCategoryId: "caixa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Se 100 gemas custam 1 €, quanto custa uma roupa de 600 gemas?",
        options: [
          { id: "opt-a", label: "0,60 €" },
          { id: "opt-b", label: "6 €" },
          { id: "opt-c", label: "60 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "600 a dividir por 100 dá 6, ou seja, 6 €.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Uma subscrição custa 5 € por mês. Quanto custa num ano?",
        options: [
          { id: "opt-a", label: "5 €" },
          { id: "opt-b", label: "50 €" },
          { id: "opt-c", label: "60 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "12 meses vezes 5 € dá 60 €.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Numa caixa-surpresa sabes sempre o que vais receber antes de pagar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Depende da sorte, e quase sempre sai uma coisa comum.",
      },
    ],
  },
  moduloHtml,
);
