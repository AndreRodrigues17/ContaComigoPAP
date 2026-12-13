import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 4.º ano — "Perder, partir, estragar". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "perder-partir-estragar",
    title: "Perder, partir, estragar",
    description: "Cuidar das coisas também é poupar.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cuidado-ou-descuido",
        type: "classify",
        title: "Cuidado ou descuido?",
        instructions: "Diz se cada hábito ajuda a cuidar das coisas ou se é um descuido que pode sair caro.",
        config: {
          categories: [
            { id: "cuidado", label: "Cuidado" },
            { id: "descuido", label: "Descuido" },
          ],
          items: [
            { id: "item-nome", label: "Escrever o nome no material escolar", correctCategoryId: "cuidado" },
            { id: "item-chuva", label: "Deixar a bola no quintal, à chuva", correctCategoryId: "descuido" },
            { id: "item-mochila", label: "Verificar a mochila antes de sair da escola", correctCategoryId: "cuidado" },
            { id: "item-casaco", label: "Pousar o casaco no recreio e ir embora", correctCategoryId: "descuido" },
            { id: "item-arranjar", label: "Arranjar um botão em vez de deitar a camisola fora", correctCategoryId: "cuidado" },
            { id: "item-tablet", label: "Usar o tablet a comer bolachas com as mãos sujas", correctCategoryId: "descuido" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "O Simão perdeu o casaco e os pais tiveram de comprar outro por 35 €. Quanto custou este descuido?",
        options: [
          { id: "opt-a", label: "Nada, perder não custa dinheiro" },
          { id: "opt-b", label: "35 €" },
          { id: "opt-c", label: "Só 1 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! O descuido custou os 35 € de um casaco novo.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "A mochila nova custa 30 € e arranjar o fecho custa 5 €. Quanto se poupa ao arranjar?",
        options: [
          { id: "opt-a", label: "5 €" },
          { id: "opt-b", label: "25 €" },
          { id: "opt-c", label: "35 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 30 € menos 5 € dá 25 € poupados.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Pôr o nome nas coisas ajuda a recuperá-las quando se perdem.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Quem as encontrar sabe logo de quem são.",
      },
    ],
  },
  moduloHtml,
);
