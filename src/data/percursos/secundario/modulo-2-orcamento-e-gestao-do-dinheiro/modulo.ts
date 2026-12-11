import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 2 do Ensino Secundário — "Orçamento e gestão do dinheiro".
 * Reutiliza a atividade "budget-planner" com um rendimento líquido mais
 * realista (1100 €) e categorias próprias de quem vive fora de casa.
 */
export const modulo2: Module = buildModule(
  {
    id: "orcamento-e-gestao-do-dinheiro",
    title: "Orçamento e gestão do dinheiro",
    description: "Organiza um orçamento mensal completo com rendimento líquido e despesas de quem vive fora de casa.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-orcamento-fora-de-casa",
        type: "budget-planner",
        title: "O orçamento da Beatriz",
        instructions:
          "A Beatriz ganha 1100 € líquidos por mês e partilha casa com amigos. Distribui o valor pelas categorias, sem ultrapassar os limites definidos.",
        config: {
          totalCents: 110000,
          categories: [
            { id: "renda-e-contas", label: "Renda e contas da casa", maxCents: 35000 },
            { id: "alimentacao", label: "Alimentação", maxCents: 25000 },
            { id: "transportes", label: "Transportes", maxCents: 6000 },
            { id: "lazer", label: "Lazer" },
            { id: "poupanca", label: "Poupança" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Qual destas é uma despesa ocasional?",
        options: [
          { id: "opt-a", label: "A renda da casa, todos os meses" },
          { id: "opt-b", label: "Uma reparação inesperada do computador" },
          { id: "opt-c", label: "O passe de transportes mensal" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Uma despesa ocasional acontece só de vez em quando, não todos os meses.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Se as despesas mensais de alguém são 750 € e o fundo de emergência tem 2250 €, quantos meses de despesas cobre?",
        options: [
          { id: "opt-a", label: "2 meses" },
          { id: "opt-b", label: "3 meses" },
          { id: "opt-c", label: "5 meses" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 2250 € ÷ 750 € = 3 meses de despesas cobertos.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Acompanhar o orçamento só no fim do mês é tão eficaz como acompanhá-lo ao longo do mês.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! Acompanhar ao longo do mês permite corrigir desvios a tempo, antes de ser tarde demais.",
      },
    ],
  },
  moduloHtml,
);
