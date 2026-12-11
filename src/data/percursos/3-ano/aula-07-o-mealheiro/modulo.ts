import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 3.º ano — "O mealheiro". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "o-mealheiro",
    title: "O mealheiro",
    description: "Guardar dinheiro para um objetivo.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-mealheiro-bola",
        type: "piggy-bank",
        title: "Juntar para uma bola",
        instructions:
          "Queres comprar uma bola de 8 €. Escolhe quanto guardas no mealheiro em cada semana até chegares ao objetivo.",
        config: {
          goalLabel: "Bola de futebol",
          goalCents: 800,
          weeklyOptionsCents: [50, 100, 200],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "O que é poupar?",
        options: [
          { id: "opt-a", label: "Gastar todo o dinheiro logo" },
          { id: "opt-b", label: "Guardar dinheiro para usar mais tarde" },
          { id: "opt-c", label: "Pedir dinheiro emprestado" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Poupar é guardar dinheiro agora para o usar mais tarde.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Se guardares 1 € por semana, quanto tens ao fim de 5 semanas?",
        options: [
          { id: "opt-a", label: "1 €" },
          { id: "opt-b", label: "5 €" },
          { id: "opt-c", label: "10 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 1 € vezes 5 semanas dá 5 €.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Saber para que estou a poupar ajuda-me a não desistir.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Com um objetivo, é mais fácil resistir a gastar o dinheiro noutra coisa.",
      },
    ],
  },
  moduloHtml,
);
