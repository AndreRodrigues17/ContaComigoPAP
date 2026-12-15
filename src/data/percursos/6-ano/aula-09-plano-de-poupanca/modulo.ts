import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 6.º ano — "Plano de poupança". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "plano-de-poupanca",
    title: "Plano de poupança",
    description: "Quanto pôr de lado por mês.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-plano-de-objetivos",
        type: "goals-plan",
        title: "O plano da Matilde",
        instructions:
          "A Matilde tem três objetivos. Para cada um, calcula quanto tem de poupar por mês (valor a dividir pelos meses).",
        config: {
          goals: [
            { id: "objetivo-auscultadores", term: "curto", label: "Auscultadores", targetCents: 3000, months: 6 },
            { id: "objetivo-bicicleta", term: "medio", label: "Bicicleta", targetCents: 12000, months: 12 },
            { id: "objetivo-computador", term: "longo", label: "Computador", targetCents: 36000, months: 36 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Queres juntar 60 € em 6 meses. Quanto tens de poupar por mês?",
        options: [
          { id: "opt-a", label: "6 €" },
          { id: "opt-b", label: "10 €" },
          { id: "opt-c", label: "54 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "60 € a dividir por 6 meses dá 10 € por mês.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "O teu plano pede mais do que consegues poupar. O que podes fazer?",
        options: [
          { id: "opt-a", label: "Aumentar o prazo de um objetivo" },
          { id: "opt-b", label: "Desistir de poupar" },
          { id: "opt-c", label: "Pedir um empréstimo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Com mais meses, a parte de cada mês fica mais pequena.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "Os objetivos de longo prazo são os que se alcançam em menos de um ano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Esses são de curto prazo. Os de longo prazo demoram mais de três anos.",
      },
    ],
  },
  moduloHtml,
);
