import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 8.º ano — "Fundo de emergência". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "fundo-de-emergencia",
    title: "Fundo de emergência",
    description: "Quanto guardar para os imprevistos.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-usar-o-fundo",
        type: "classify",
        title: "Usavas o fundo?",
        instructions: "O fundo é só para imprevistos importantes. Decide em cada caso.",
        config: {
          categories: [
            { id: "sim", label: "Uso o fundo" },
            { id: "nao", label: "Não uso" },
          ],
          items: [
            { id: "item-esquentador", label: "O esquentador avariou no inverno", correctCategoryId: "sim" },
            { id: "item-consola", label: "A consola nova está em promoção", correctCategoryId: "nao" },
            { id: "item-desemprego", label: "Um dos pais ficou sem trabalho", correctCategoryId: "sim" },
            { id: "item-natal", label: "As prendas de Natal", correctCategoryId: "nao" },
            { id: "item-dente", label: "Um tratamento urgente no dentista", correctCategoryId: "sim" },
            { id: "item-ferias", label: "As férias de agosto", correctCategoryId: "nao" },
          ],
        },
      },
      {
        id: "atividade-encher-o-fundo",
        type: "savings-goal",
        title: "Encher o fundo",
        instructions:
          "A família do Otávio gasta 900 € por mês no essencial e quer um fundo de 3 meses. Escolhe quanto guardar por mês e vê quanto tempo demora.",
        config: {
          goalLabel: "Fundo de emergência de 3 meses",
          goalCents: 270000,
          suggestedWeeklyCents: [10000, 15000, 22500],
          periodLabel: "mês",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Uma família gasta 1100 € por mês no essencial. De quanto deve ser um fundo de 4 meses?",
        options: [
          { id: "opt-a", label: "1100 €" },
          { id: "opt-b", label: "2750 €" },
          { id: "opt-c", label: "4400 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "1100 € × 4 meses = 4400 €.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Onde faz mais sentido guardar o fundo de emergência?",
        options: [
          { id: "opt-a", label: "Numa conta poupança que deixe levantar logo" },
          { id: "opt-b", label: "Em ações de uma empresa" },
          { id: "opt-c", label: "Num depósito que não deixa levantar durante 5 anos" },
        ],
        correctOptionId: "opt-a",
        explanation: "O fundo tem de estar seguro e disponível no dia em que for preciso.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Se não houver dinheiro para 3 meses, não vale a pena começar um fundo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Começa-se com uma meta pequena, e 500 € já resolvem muitos imprevistos.",
      },
    ],
  },
  moduloHtml,
);
