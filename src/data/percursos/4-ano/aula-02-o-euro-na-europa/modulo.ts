import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 4.º ano — "O euro na Europa". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "o-euro-na-europa",
    title: "O euro na Europa",
    description: "Que países usam o euro e porquê.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-usa-o-euro",
        type: "classify",
        title: "Usa o euro?",
        instructions: "Para cada país, diz se lá se paga com euros ou com outra moeda.",
        config: {
          categories: [
            { id: "euro", label: "Usa o euro" },
            { id: "outra", label: "Usa outra moeda" },
          ],
          items: [
            { id: "item-portugal", label: "Portugal", correctCategoryId: "euro" },
            { id: "item-reino-unido", label: "Reino Unido", correctCategoryId: "outra" },
            { id: "item-espanha", label: "Espanha", correctCategoryId: "euro" },
            { id: "item-suica", label: "Suíça", correctCategoryId: "outra" },
            { id: "item-franca", label: "França", correctCategoryId: "euro" },
            { id: "item-brasil", label: "Brasil", correctCategoryId: "outra" },
            { id: "item-italia", label: "Itália", correctCategoryId: "euro" },
            { id: "item-estados-unidos", label: "Estados Unidos", correctCategoryId: "outra" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Em que ano começaram a ser usadas as moedas e notas de euro?",
        options: [
          { id: "opt-a", label: "1974" },
          { id: "opt-b", label: "2002" },
          { id: "opt-c", label: "2020" },
        ],
        correctOptionId: "opt-b",
        explanation: "As moedas e notas de euro chegaram no dia 1 de janeiro de 2002.",
      },
      {
        id: "pergunta-2-2",
        type: "true-false",
        prompt: "Uma moeda de 1 € feita em França pode ser usada para pagar em Portugal.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Todas as moedas de euro valem o mesmo em qualquer país do euro.",
      },
      {
        id: "pergunta-2-3",
        type: "multiple-choice",
        prompt: "Qual é uma vantagem de vários países usarem a mesma moeda?",
        options: [
          { id: "opt-a", label: "Quem viaja não precisa de trocar dinheiro" },
          { id: "opt-b", label: "As coisas ficam todas de graça" },
          { id: "opt-c", label: "Deixa de ser preciso trabalhar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Quem viaja usa os mesmos euros, e também fica mais fácil comparar preços e fazer negócios entre países.",
      },
    ],
  },
  moduloHtml,
);
