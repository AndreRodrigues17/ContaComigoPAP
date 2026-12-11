import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 3 do 3.º Ciclo — "Juros: poupar e pedir emprestado".
 * Nova atividade "simple-interest": calculadora guiada de juro simples,
 * com fórmula visível e tabela ano a ano.
 */
export const modulo3: Module = buildModule(
  {
    id: "juros-poupar-e-pedir-emprestado",
    title: "Juros: poupar e pedir emprestado",
    description: "O que é o juro, a taxa de juro e como funciona o juro simples.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-juro-simples",
        type: "simple-interest",
        title: "Quanto juro se ganha?",
        instructions: "Calcula o juro simples ganho ao fim do prazo, antes de veres a fórmula e a tabela.",
        config: {
          scenarioLabel:
            "A Beatriz colocou 300 € numa conta poupança com juro simples de 5% ao ano, durante 3 anos.",
          capitalCents: 30000,
          ratePercent: 5,
          years: 3,
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "O que é a taxa de juro?",
        options: [
          { id: "opt-a", label: "O valor total guardado numa conta" },
          { id: "opt-b", label: "A percentagem que define o valor do juro" },
          { id: "opt-c", label: "O nome do banco onde se poupa" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! A taxa de juro é a percentagem que define quanto juro se ganha ou paga.",
      },
      {
        id: "pergunta-3-2",
        type: "true-false",
        prompt: "No juro simples, os juros de cada ano incidem sempre sobre o capital inicial.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! É essa a diferença entre juro simples e juro composto.",
      },
      {
        id: "pergunta-3-3",
        type: "multiple-choice",
        prompt: "Se guardas 100 € com uma taxa de juro simples de 10% ao ano, quanto juro ganhas em 1 ano?",
        options: [
          { id: "opt-a", label: "1 €" },
          { id: "opt-b", label: "10 €" },
          { id: "opt-c", label: "100 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 100 € × 10% = 10 € de juro nesse ano.",
      },
    ],
  },
  moduloHtml,
);
