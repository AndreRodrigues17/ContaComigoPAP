import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 4.º ano — "O meu primeiro orçamento". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "o-meu-primeiro-orcamento",
    title: "O meu primeiro orçamento",
    description: "Planear a semanada.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-orcamento-semanada",
        type: "budget-planner",
        title: "O plano da semanada",
        instructions:
          "Recebeste 6 € de semanada. Distribui-os pelas partes, respeitando os limites indicados. No fim, a soma tem de dar exatamente 6 €.",
        config: {
          totalCents: 600,
          categories: [
            { id: "lanches", label: "Lanches", maxCents: 300 },
            { id: "brincadeiras", label: "Cromos e brincadeiras", maxCents: 200 },
            { id: "mealheiro", label: "Mealheiro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "O que é um orçamento?",
        options: [
          { id: "opt-a", label: "Um plano para o dinheiro, feito antes de gastar" },
          { id: "opt-b", label: "Uma lista de coisas que já comprámos" },
          { id: "opt-c", label: "Um tipo de moeda" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O orçamento decide antes para onde vai o dinheiro.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Tens 5 € de semanada. Planeias 2 € para lanches e 1 € para cromos. Quanto fica para o mealheiro?",
        options: [
          { id: "opt-a", label: "1 €" },
          { id: "opt-b", label: "2 €" },
          { id: "opt-c", label: "3 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 5 € menos 2 € menos 1 € dá 2 € para o mealheiro.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Se numa semana não cumprir o plano, posso ajustá-lo na semana seguinte.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Um orçamento vai-se melhorando com o tempo.",
      },
    ],
  },
  moduloHtml,
);
