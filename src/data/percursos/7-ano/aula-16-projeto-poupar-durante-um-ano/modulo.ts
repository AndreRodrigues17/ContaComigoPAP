import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 7.º ano — "Projeto: poupar durante um ano". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-poupar-durante-um-ano",
    title: "Projeto: poupar durante um ano",
    description: "Um plano de poupança anual em Excel.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tres-objetivos",
        type: "goals-plan",
        title: "Quanto guardar por mês?",
        instructions:
          "A Benedita tem três objetivos. Divide cada valor pelo número de meses e escreve quanto tem de guardar por mês para cada um.",
        config: {
          goals: [
            { id: "obj-prenda", term: "curto", label: "Prenda para a mãe", targetCents: 3000, months: 3 },
            { id: "obj-patins", term: "medio", label: "Patins em linha", targetCents: 9600, months: 12 },
            { id: "obj-viagem", term: "longo", label: "Viagem de finalistas do 9.º ano", targetCents: 16800, months: 24 },
          ],
        },
      },
      {
        id: "atividade-formulas-do-plano",
        type: "match-pairs",
        title: "As fórmulas do plano",
        instructions:
          "Usa a tabela da aula: Planeado na coluna B, Guardado na C, Total na D e o objetivo em G1. Liga cada pergunta à fórmula.",
        config: {
          pairs: [
            { id: "par-planeado", term: "Quanto planeei ao todo?", definition: "=SOMA(B2:B13)" },
            { id: "par-guardado", term: "Quanto guardei ao todo?", definition: "=SOMA(C2:C13)" },
            { id: "par-acumulado", term: "Quanto tenho no fim do 2.º mês?", definition: "=D2+C3" },
            { id: "par-falta", term: "Quanto falta para o objetivo?", definition: "=G1-C14" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "Queres juntar 180 € em 12 meses. Quanto guardas por mês?",
        options: [
          { id: "opt-a", label: "12 €" },
          { id: "opt-b", label: "15 €" },
          { id: "opt-c", label: "18 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "180 € a dividir por 12 meses dá 15 € por mês.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "O objetivo é 240 €. Passaram 8 meses e tens 140 €. Quanto tens de guardar em cada um dos 4 meses que faltam?",
        options: [
          { id: "opt-a", label: "25 €" },
          { id: "opt-b", label: "20 €" },
          { id: "opt-c", label: "35 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Faltam 240 € − 140 € = 100 €, e 100 € a dividir por 4 meses dá 25 €.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Se falhares um mês, o melhor é desistir do plano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Reparte o que falta pelos meses que sobram e continua.",
      },
    ],
  },
  moduloHtml,
);
