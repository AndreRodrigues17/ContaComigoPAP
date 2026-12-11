import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 2 de Adultos — "Poupança e fundo de emergência".
 * Reutiliza a atividade "savings-goal" com base mensal (`periodLabel: "mês"`)
 * para planear a poupança até ao fundo de emergência — sem componente novo.
 * O cálculo do valor do fundo a partir das despesas mensais é trabalhado
 * numa das perguntas, com a conta explicada no feedback.
 */
export const modulo2: Module = buildModule(
  {
    id: "poupanca-e-fundo-de-emergencia",
    title: "Poupança e fundo de emergência",
    description: "Porque poupar, fundo de emergência, poupança automática, objetivos e liquidez.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-fundo-emergencia",
        type: "savings-goal",
        title: "O fundo de emergência da Marta",
        instructions:
          "As despesas essenciais mensais da Marta somam 1550 €. Ela quer um fundo de emergência de 4 meses (6200 €). Escolhe quanto poupar por mês e vê quanto tempo demora a atingi-lo.",
        config: {
          goalLabel: "Fundo de emergência (4 meses de despesas essenciais)",
          goalCents: 620000,
          suggestedWeeklyCents: [10000, 15000, 20000, 25000],
          periodLabel: "mês",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt:
          "As despesas essenciais mensais de alguém somam 1200 €. Seguindo a referência de 4 meses, qual seria o fundo de emergência recomendado?",
        options: [
          { id: "opt-a", label: "1200 €" },
          { id: "opt-b", label: "4800 €" },
          { id: "opt-c", label: "12 000 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 1200 € × 4 meses = 4800 €.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Onde é normalmente mais sensato guardar o fundo de emergência?",
        options: [
          { id: "opt-a", label: "Num sítio de fácil acesso (alta liquidez), mesmo que renda pouco" },
          { id: "opt-b", label: "Em ações, para tentar render o máximo possível" },
          { id: "opt-c", label: "Em dinheiro, escondido em casa, para ninguém saber" },
        ],
        correctOptionId: "opt-a",
        explanation:
          "Exato! O fundo de emergência pode ser preciso a qualquer momento, por isso a facilidade de acesso é mais importante do que o rendimento.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Se a poupança não render nada, o dinheiro guardado mantém sempre o mesmo poder de compra ao longo dos anos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation:
          "Certo! Com a inflação, o mesmo valor guardado compra cada vez menos ao longo do tempo, se não render nada.",
      },
    ],
  },
  moduloHtml,
);
