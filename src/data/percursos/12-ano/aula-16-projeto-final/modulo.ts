import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 12.º ano — "Projeto final". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-final",
    title: "Projeto final",
    description: "Plano financeiro para os primeiros 5 anos de vida adulta.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-objetivos-do-vasco",
        type: "goals-plan",
        title: "Os três objetivos do Vasco",
        instructions:
          "Para cada objetivo, calcula quanto o Vasco tem de poupar por mês (valor a dividir pelos meses). Depois compara a soma com os 433 € que lhe sobram.",
        config: {
          goals: [
            { id: "objetivo-fundo", term: "curto", label: "Fundo de emergência", targetCents: 240000, months: 12 },
            { id: "objetivo-carta", term: "medio", label: "Carta de condução", targetCents: 90000, months: 18 },
            { id: "objetivo-entrada", term: "longo", label: "Entrada para uma casa", targetCents: 1500000, months: 60 },
          ],
        },
      },
      {
        id: "atividade-onde-guardar",
        type: "match-pairs",
        title: "Uma decisão para cada situação",
        instructions: "Junta o que aprendeste ao longo dos anos. Liga cada situação à melhor decisão.",
        config: {
          pairs: [
            { id: "par-emergencia", term: "Fundo de emergência", definition: "Conta ou depósito que se possa levantar logo" },
            { id: "par-longo", term: "Poupança para daqui a 30 anos", definition: "Fundos diversificados, com comissões baixas" },
            { id: "par-credito", term: "Três propostas de crédito iguais no valor e no prazo", definition: "Escolher pela TAEG" },
            { id: "par-emprego", term: "Dois empregos com número de meses diferente", definition: "Comparar o total do ano" },
            { id: "par-risco", term: "Um azar que não conseguias pagar", definition: "Fazer um seguro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "Os teus objetivos pedem 500 € por mês e só te sobram 433 €. O que fazes?",
        options: [
          { id: "opt-a", label: "Pedes um crédito para a diferença" },
          { id: "opt-b", label: "Mudas a ordem, o prazo ou o valor de um deles" },
          { id: "opt-c", label: "Desistes de todos" },
        ],
        correctOptionId: "opt-b",
        explanation: "Um plano ajusta-se. Começa pelo fundo de emergência, e o resto encaixa depois.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Entram 15 100 € por ano e saem 9900 €. Quanto podes poupar em cinco anos, se nada mudar?",
        options: [
          { id: "opt-a", label: "26 000 €" },
          { id: "opt-b", label: "5200 €" },
          { id: "opt-c", label: "75 500 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "15 100 − 9900 = 5200 € por ano, e 5200 × 5 = 26 000 €.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Um bom plano financeiro faz-se uma vez e nunca mais se muda.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A vida muda, e o plano muda com ela. Revê-o pelo menos uma vez por ano.",
      },
    ],
  },
  moduloHtml,
);
