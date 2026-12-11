import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 3.º ano — "Partilhar e ajudar". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "partilhar-e-ajudar",
    title: "Partilhar e ajudar",
    description: "Dar, doar e ajudar quem precisa.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-formas-de-ajudar",
        type: "classify",
        title: "Como estou a ajudar?",
        instructions: "Em cada situação, a ajuda é feita com dinheiro ou com coisas e tempo?",
        config: {
          categories: [
            { id: "dinheiro", label: "Com dinheiro" },
            { id: "coisas-tempo", label: "Com coisas ou tempo" },
          ],
          items: [
            { id: "item-moeda-campanha", label: "Pôr 1 € na campanha da escola", correctCategoryId: "dinheiro" },
            { id: "item-roupa", label: "Dar roupa que já não me serve", correctCategoryId: "coisas-tempo" },
            { id: "item-ler-avo", label: "Ler uma história à avó", correctCategoryId: "coisas-tempo" },
            { id: "item-comprar-racao", label: "Comprar ração para o canil", correctCategoryId: "dinheiro" },
            { id: "item-explicar", label: "Explicar a matéria a um colega", correctCategoryId: "coisas-tempo" },
            { id: "item-brinquedos", label: "Doar brinquedos a uma associação", correctCategoryId: "coisas-tempo" },
          ],
        },
      },
      {
        id: "atividade-tres-frascos",
        type: "split-allowance",
        title: "Os três frascos",
        instructions:
          "Recebeste 10 €. Divide-os pelos frascos de gastar, guardar e partilhar. O total tem de dar exatamente 10 €.",
        config: {
          totalCents: 1000,
          parts: [
            { id: "gastar", label: "Gastar" },
            { id: "guardar", label: "Guardar" },
            { id: "partilhar", label: "Partilhar", optional: true },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Qual destas é uma forma de ajudar sem usar dinheiro?",
        options: [
          { id: "opt-a", label: "Ajudar um colega a estudar" },
          { id: "opt-b", label: "Comprar um presente" },
          { id: "opt-c", label: "Pagar um lanche" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O nosso tempo e a nossa ajuda também valem muito.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "O que é doar?",
        options: [
          { id: "opt-a", label: "Vender uma coisa a alguém" },
          { id: "opt-b", label: "Dar uma coisa a quem precisa, sem pedir nada em troca" },
          { id: "opt-c", label: "Emprestar uma coisa por uns dias" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Doar é dar sem pedir nada em troca.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Para ajudar, é preciso dar muito dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Uma pequena parte, uma coisa que já não usas ou um pouco do teu tempo também ajudam.",
      },
    ],
  },
  moduloHtml,
);
