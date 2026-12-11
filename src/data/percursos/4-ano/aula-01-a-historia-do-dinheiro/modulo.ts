import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 4.º ano — "A história do dinheiro". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "a-historia-do-dinheiro",
    title: "A história do dinheiro",
    description: "Conchas, moedas, notas e dinheiro digital.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-historia-pares",
        type: "match-pairs",
        title: "Viagem no tempo",
        instructions: "Liga cada palavra ao que ela quer dizer na história do dinheiro.",
        config: {
          pairs: [
            { id: "par-troca", term: "Troca direta", definition: "Trocar coisas sem usar dinheiro" },
            { id: "par-sal", term: "Sal", definition: "Usado antigamente para pagar" },
            { id: "par-notas", term: "Notas de papel", definition: "Inventadas na China, mais leves do que moedas" },
            { id: "par-escudo", term: "Escudo", definition: "O dinheiro de Portugal antes do euro" },
            { id: "par-digital", term: "Dinheiro digital", definition: "Dinheiro no banco, usado com cartão ou telemóvel" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "O que apareceu primeiro?",
        options: [
          { id: "opt-a", label: "As notas de papel" },
          { id: "opt-b", label: "As moedas de metal" },
          { id: "opt-c", label: "O cartão" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! As moedas de metal apareceram antes das notas e muito antes dos cartões.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Que dinheiro se usava em Portugal antes do euro?",
        options: [
          { id: "opt-a", label: "O dólar" },
          { id: "opt-b", label: "A libra" },
          { id: "opt-c", label: "O escudo" },
        ],
        correctOptionId: "opt-c",
        explanation: "Isso mesmo! O escudo foi usado em Portugal até à chegada do euro, em 2002.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "O dinheiro digital, que não se vê, não é dinheiro verdadeiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! O dinheiro no cartão ou no telemóvel é tão verdadeiro como uma moeda: está guardado no banco.",
      },
    ],
  },
  moduloHtml,
);
