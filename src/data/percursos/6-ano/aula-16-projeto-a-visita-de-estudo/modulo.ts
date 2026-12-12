import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 6.º ano — "Projeto: a visita de estudo". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-a-visita-de-estudo",
    title: "Projeto: a visita de estudo",
    description: "Plano de poupança da turma.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-custos-da-visita",
        type: "goals-plan",
        title: "Quanto juntar por mês?",
        instructions:
          "A visita é daqui a 8 meses. Para cada custo, calcula quanto a turma tem de juntar por mês (valor a dividir pelos meses).",
        config: {
          goals: [
            { id: "custo-autocarro", term: "curto", label: "Autocarro", targetCents: 24000, months: 8 },
            { id: "custo-bilhetes", term: "curto", label: "Bilhetes", targetCents: 16000, months: 8 },
            { id: "custo-lanche", term: "curto", label: "Lanche", targetCents: 8000, months: 8 },
          ],
        },
      },
      {
        id: "atividade-ritmo-da-turma",
        type: "savings-goal",
        title: "O ritmo da turma",
        instructions:
          "A visita custa 480 € ao todo. Experimenta quanto a turma pode juntar por mês e vê em quantos meses lá chega.",
        config: {
          goalLabel: "Visita de estudo",
          goalCents: 48000,
          suggestedWeeklyCents: [4000, 6000, 8000],
          periodLabel: "mês",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "O autocarro custa 240 €, os bilhetes 160 € e o lanche 80 €. Quanto custa a visita?",
        options: [
          { id: "opt-a", label: "400 €" },
          { id: "opt-b", label: "480 €" },
          { id: "opt-c", label: "560 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "240 € + 160 € + 80 € = 480 €.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "A turma tem de juntar 60 € por mês e são 20 alunos. Quanto dá cada um por mês?",
        options: [
          { id: "opt-a", label: "3 €" },
          { id: "opt-b", label: "6 €" },
          { id: "opt-c", label: "20 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "60 € a dividir por 20 alunos dá 3 €.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Pedir preços a mais do que uma empresa pode ajudar a turma a poupar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. O mesmo serviço pode ter preços muito diferentes.",
      },
    ],
  },
  moduloHtml,
);
