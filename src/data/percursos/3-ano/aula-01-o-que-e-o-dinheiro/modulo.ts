import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 3.º ano — "O que é o dinheiro?". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "o-que-e-o-dinheiro",
    title: "O que é o dinheiro?",
    description: "A troca direta e porque se inventou o dinheiro.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-troca-ou-dinheiro",
        type: "classify",
        title: "Troca direta ou dinheiro?",
        instructions: "Lê cada situação e diz se foi uma troca direta ou se se usou dinheiro.",
        config: {
          categories: [
            { id: "troca", label: "Troca direta" },
            { id: "dinheiro", label: "Usei dinheiro" },
          ],
          items: [
            { id: "item-cromos", label: "Dei um cromo repetido e recebi outro cromo", correctCategoryId: "troca" },
            { id: "item-pao", label: "Paguei 1 € por um pão", correctCategoryId: "dinheiro" },
            { id: "item-lapis", label: "Troquei um lápis por uma borracha", correctCategoryId: "troca" },
            { id: "item-livro", label: "Comprei um livro na feira", correctCategoryId: "dinheiro" },
            { id: "item-macas", label: "Dei maçãs ao vizinho e ele deu-me ovos", correctCategoryId: "troca" },
            { id: "item-autocarro", label: "Paguei o bilhete do autocarro", correctCategoryId: "dinheiro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "O que é a troca direta?",
        options: [
          { id: "opt-a", label: "Trocar uma coisa por outra, sem usar dinheiro" },
          { id: "opt-b", label: "Pagar com moedas" },
          { id: "opt-c", label: "Guardar dinheiro no mealheiro" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Na troca direta dá-se uma coisa e recebe-se outra, sem dinheiro pelo meio.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Qual era o grande problema da troca direta?",
        options: [
          { id: "opt-a", label: "Era demasiado rápida" },
          { id: "opt-b", label: "A outra pessoa podia não querer o que tínhamos" },
          { id: "opt-c", label: "Não havia nenhum problema" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Se o padeiro não quisesse peixe, o pescador ficava sem pão.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "O dinheiro serve para comprar coisas e também para guardar para mais tarde.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! O dinheiro não se estraga, por isso podemos guardá-lo e usá-lo depois.",
      },
    ],
  },
  moduloHtml,
);
