import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 3.º ano — "Não desperdiçar". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "nao-desperdicar",
    title: "Não desperdiçar",
    description: "Cuidar das coisas, reutilizar, poupar água e luz.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-poupa-ou-desperdica",
        type: "classify",
        title: "Poupa ou desperdiça?",
        instructions: "Lê cada hábito e diz se ajuda a poupar ou se é um desperdício.",
        config: {
          categories: [
            { id: "poupa", label: "Poupa" },
            { id: "desperdica", label: "Desperdiça" },
          ],
          items: [
            { id: "item-apagar-luz", label: "Apagar a luz ao sair do quarto", correctCategoryId: "poupa" },
            { id: "item-torneira", label: "Deixar a torneira aberta a lavar os dentes", correctCategoryId: "desperdica" },
            { id: "item-rascunho", label: "Usar folhas já usadas para rascunho", correctCategoryId: "poupa" },
            { id: "item-prato", label: "Pôr no prato mais comida do que vou comer", correctCategoryId: "desperdica" },
            { id: "item-coser", label: "Arranjar a mochila em vez de comprar outra", correctCategoryId: "poupa" },
            { id: "item-televisao", label: "Deixar a televisão ligada sem ninguém a ver", correctCategoryId: "desperdica" },
            { id: "item-estojo", label: "Guardar os lápis no estojo para não se perderem", correctCategoryId: "poupa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Porque é que poupar água e luz ajuda a família?",
        options: [
          { id: "opt-a", label: "Porque a família paga menos nas contas" },
          { id: "opt-b", label: "Porque a água e a luz são de graça" },
          { id: "opt-c", label: "Não ajuda em nada" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! A água e a luz pagam-se todos os meses: gastar menos é pagar menos.",
      },
      {
        id: "pergunta-14-2",
        type: "true-false",
        prompt: "Cuidar bem das minhas coisas faz com que durem mais tempo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! E assim não é preciso gastar dinheiro a comprar outras tão cedo.",
      },
      {
        id: "pergunta-14-3",
        type: "multiple-choice",
        prompt: "Qual destas é uma forma de reutilizar?",
        options: [
          { id: "opt-a", label: "Deitar fora um frasco vazio" },
          { id: "opt-b", label: "Usar um frasco vazio para guardar lápis" },
          { id: "opt-c", label: "Comprar um frasco novo" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Reutilizar é dar uma nova vida a uma coisa em vez de a deitar fora.",
      },
    ],
  },
  moduloHtml,
);
