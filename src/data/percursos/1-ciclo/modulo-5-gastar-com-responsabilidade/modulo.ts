import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 5 do 1.º Ciclo — "Gastar com responsabilidade". Texto em `modulo.html`. */
export const modulo5: Module = buildModule(
  {
    id: "gastar-com-responsabilidade",
    title: "Gastar com responsabilidade",
    description: "Aprende a pensar antes de comprar e a comparar preços.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tens-10-euros",
        type: "budget-choice",
        title: "Tens 10 €",
        instructions: "Escolhe os itens que queres comprar sem ultrapassar os 10 €. Podes escolher mais do que um.",
        config: {
          budgetCents: 1000,
          items: [
            { id: "item-livro", label: "Livro de aventuras", priceCents: 400 },
            { id: "item-bola", label: "Bola de futebol", priceCents: 600 },
            { id: "item-jogo", label: "Jogo de cartas", priceCents: 300 },
            { id: "item-caderno", label: "Caderno de desenho", priceCents: 200 },
            { id: "item-puzzle", label: "Puzzle de 100 peças", priceCents: 500 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Antes de comprar algo, o que é boa ideia fazer?",
        options: [
          { id: "opt-a", label: "Comprar logo, sem pensar" },
          { id: "opt-b", label: "Pensar se precisas mesmo e comparar preços" },
          { id: "opt-c", label: "Comprar sempre a coisa mais cara" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Pensar antes de comprar e comparar preços ajuda a fazer melhores escolhas.",
      },
      {
        id: "pergunta-5-2",
        type: "true-false",
        prompt: "Cuidar bem dos objetos ajuda a que durem mais tempo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Cuidar dos objetos evita ter de os substituir tão depressa.",
      },
      {
        id: "pergunta-5-3",
        type: "multiple-choice",
        prompt: "Tens 10 € e um livro custa 12 €. O que podes fazer?",
        options: [
          { id: "opt-a", label: "Comprar na mesma, mesmo sem ter dinheiro suficiente" },
          { id: "opt-b", label: "Escolher outra coisa mais barata ou poupar mais um pouco" },
          { id: "opt-c", label: "Pedir para pagarem a diferença sem avisar ninguém" },
        ],
        correctOptionId: "opt-b",
        explanation:
          "Boa escolha! Quando não temos dinheiro suficiente, podemos escolher algo mais barato ou continuar a poupar.",
      },
    ],
  },
  moduloHtml,
);
