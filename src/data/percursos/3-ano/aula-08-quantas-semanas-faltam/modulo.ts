import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 3.º ano — "Quantas semanas faltam?". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "quantas-semanas-faltam",
    title: "Quantas semanas faltam?",
    description: "Objetivo, prazo e paciência.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-objetivo-jogo",
        type: "savings-goal",
        title: "Quanto tempo até ao jogo?",
        instructions:
          "Um jogo de tabuleiro custa 12 €. Experimenta guardar valores diferentes por semana e vê quantas semanas demoras.",
        config: {
          goalLabel: "Jogo de tabuleiro",
          goalCents: 1200,
          suggestedWeeklyCents: [100, 200, 300],
          periodLabel: "semana",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Queres uns patins de 10 € e guardas 2 € por semana. Quantas semanas precisas?",
        options: [
          { id: "opt-a", label: "2 semanas" },
          { id: "opt-b", label: "5 semanas" },
          { id: "opt-c", label: "10 semanas" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 2 € em cada uma de 5 semanas dá 10 €.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Se guardares mais dinheiro por semana, o que acontece?",
        options: [
          { id: "opt-a", label: "Chegas ao objetivo mais depressa" },
          { id: "opt-b", label: "Demoras mais tempo" },
          { id: "opt-c", label: "Nada muda" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Quanto mais guardas de cada vez, menos semanas precisas.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Se um dia me apetecer gastar o dinheiro do mealheiro, o melhor é lembrar-me do meu objetivo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Lembrar o objetivo e quanto já juntaste ajuda a ter paciência.",
      },
    ],
  },
  moduloHtml,
);
