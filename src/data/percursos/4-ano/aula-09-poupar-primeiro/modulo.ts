import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 4.º ano — "Poupar primeiro". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "poupar-primeiro",
    title: "Poupar primeiro",
    description: "Separar uma parte antes de gastar.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-primeiro-ou-o-que-sobra",
        type: "classify",
        title: "Poupar primeiro ou guardar o que sobra?",
        instructions: "Lê o que cada criança faz e diz se está a poupar primeiro ou só a guardar o que sobra.",
        config: {
          categories: [
            { id: "primeiro", label: "Poupa primeiro" },
            { id: "sobra", label: "Guarda o que sobra" },
          ],
          items: [
            { id: "item-logo-mealheiro", label: "Recebe a semanada e põe logo 1 € no mealheiro", correctCategoryId: "primeiro" },
            { id: "item-fim-semana", label: "Espera pelo domingo para ver se ainda tem dinheiro", correctCategoryId: "sobra" },
            { id: "item-prenda", label: "Separa uma parte da prenda de anos antes de ir às compras", correctCategoryId: "primeiro" },
            { id: "item-depois-loja", label: "Vai à loja e guarda o troco, se houver", correctCategoryId: "sobra" },
            { id: "item-envelope", label: "Tem um envelope onde guarda 2 € de cada 10 € assim que os recebe", correctCategoryId: "primeiro" },
          ],
        },
      },
      {
        id: "atividade-objetivo-capacete",
        type: "savings-goal",
        title: "O capacete da bicicleta",
        instructions:
          "Queres um capacete de 20 €. Experimenta quanto podes poupar primeiro em cada semana e vê quando chegas lá.",
        config: {
          goalLabel: "Capacete de bicicleta",
          goalCents: 2000,
          suggestedWeeklyCents: [100, 200, 400],
          periodLabel: "semana",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "O que diz a regra \"poupar primeiro\"?",
        options: [
          { id: "opt-a", label: "Separar a poupança assim que se recebe o dinheiro" },
          { id: "opt-b", label: "Gastar tudo primeiro e poupar depois" },
          { id: "opt-c", label: "Só poupar quando se é adulto" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Primeiro guarda-se a parte da poupança, depois gasta-se o resto.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "Recebes 10 € e guardas logo 2 €. Quanto fica para gastar?",
        options: [
          { id: "opt-a", label: "2 €" },
          { id: "opt-b", label: "8 €" },
          { id: "opt-c", label: "12 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 10 € menos 2 € dá 8 € para gastar.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "Quem guarda só o que sobra no fim da semana poupa sempre mais.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Muitas vezes não sobra nada. Poupar primeiro garante que guardas sempre alguma coisa.",
      },
    ],
  },
  moduloHtml,
);
