import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 4.º ano — "Projeto: a festa da turma". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-a-festa-da-turma",
    title: "Projeto: a festa da turma",
    description: "Organizar uma festa com um orçamento.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-compras-da-festa",
        type: "budget-choice",
        title: "As compras da festa",
        instructions:
          "A turma tem 30 € para a festa. Escolhe o que comprar, começando pelo essencial, sem passar dos 30 €.",
        config: {
          budgetCents: 3000,
          items: [
            { id: "festa-sumos", label: "Sumos para a turma", priceCents: 800 },
            { id: "festa-pratos-copos", label: "Pratos e copos reutilizáveis", priceCents: 500 },
            { id: "festa-bolachas", label: "Bolachas e fruta", priceCents: 900 },
            { id: "festa-baloes", label: "Balões", priceCents: 300 },
            { id: "festa-faixa", label: "Faixa decorativa comprada", priceCents: 800 },
            { id: "festa-musica", label: "Colunas de música alugadas", priceCents: 1200 },
          ],
        },
      },
      {
        id: "atividade-dividir-festa",
        type: "budget-planner",
        title: "Dividir o orçamento",
        instructions:
          "Agora divide os 30 € pelas partes da festa, respeitando os limites. No fim, a soma tem de dar exatamente 30 €.",
        config: {
          totalCents: 3000,
          categories: [
            { id: "comida", label: "Comida e bebidas", maxCents: 2000 },
            { id: "material", label: "Pratos e copos", maxCents: 600 },
            { id: "decoracao", label: "Decoração", maxCents: 400 },
            { id: "guardar", label: "Guardar para a visita de estudo" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "Qual é o primeiro passo para organizar a festa?",
        options: [
          { id: "opt-a", label: "Saber quanto dinheiro há" },
          { id: "opt-b", label: "Comprar tudo o que se vê na loja" },
          { id: "opt-c", label: "Escolher as decorações mais caras" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Sem saber o orçamento não se consegue planear.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "A festa custou 26 € e a turma tinha 30 €. Quanto sobrou?",
        options: [
          { id: "opt-a", label: "4 €" },
          { id: "opt-b", label: "6 €" },
          { id: "opt-c", label: "56 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! 30 € menos 26 € dá 4 €.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Fazer as decorações na aula pode ajudar a poupar dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Usar o que já existe e criar à mão poupa dinheiro.",
      },
    ],
  },
  moduloHtml,
);
