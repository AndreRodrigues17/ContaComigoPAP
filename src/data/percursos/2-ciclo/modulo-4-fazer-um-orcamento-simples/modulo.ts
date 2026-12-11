import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 4 do 2.º Ciclo — "Fazer um orçamento simples". */
export const modulo4: Module = buildModule(
  {
    id: "fazer-um-orcamento-simples",
    title: "Fazer um orçamento simples",
    description: "Aprende a planear como usar o teu dinheiro por categorias.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-orcamento-mensal",
        type: "budget-planner",
        title: "Monta o teu orçamento de 30 €",
        instructions:
          "Distribui os 30 € pelas quatro categorias. Partilhar e Imprevistos têm um limite máximo definido.",
        config: {
          totalCents: 3000,
          categories: [
            { id: "guardar", label: "Guardar" },
            { id: "gastar", label: "Gastar" },
            { id: "partilhar", label: "Partilhar", maxCents: 600 },
            { id: "imprevistos", label: "Imprevistos", maxCents: 800 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Para que serve um orçamento?",
        options: [
          { id: "opt-a", label: "Para gastar tudo mais depressa" },
          { id: "opt-b", label: "Para planear como usar o dinheiro antes de o gastar" },
          { id: "opt-c", label: "Para esconder dinheiro dos pais" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Um orçamento é um plano para saber como vais usar o teu dinheiro.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "Reservar uma categoria para imprevistos ajuda quando aparece uma despesa inesperada.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Ter dinheiro reservado para imprevistos evita ficar sem soluções quando algo corre mal.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "O teu orçamento falhou este mês porque gastaste mais do que previsto numa categoria. O que fazes?",
        options: [
          { id: "opt-a", label: "Desisto de fazer orçamentos" },
          { id: "opt-b", label: "Ajusto o orçamento no mês seguinte" },
          { id: "opt-c", label: "Finjo que não aconteceu nada" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Um orçamento pode e deve ser ajustado quando as coisas não correm como previsto.",
      },
    ],
  },
  moduloHtml,
);
