import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 9.º ano — "Obrigações". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "obrigacoes",
    title: "Obrigações",
    description: "Emprestar dinheiro a empresas e ao Estado.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cupoes",
        type: "simple-interest",
        title: "Quanto recebes em cupões?",
        instructions: "O cupão paga-se todos os anos sobre o valor emprestado. Calcula o total, antes de impostos.",
        config: {
          scenarioLabel: "O Virgílio compra 2000 € em obrigações, com cupão de 3,5% ao ano e maturidade de 4 anos.",
          capitalCents: 200000,
          ratePercent: 3.5,
          years: 4,
        },
      },
      {
        id: "atividade-acao-ou-obrigacao",
        type: "classify",
        title: "Ação ou obrigação?",
        instructions: "Lê cada frase e diz de que investimento se trata.",
        config: {
          categories: [
            { id: "acao", label: "Ação" },
            { id: "obrigacao", label: "Obrigação" },
          ],
          items: [
            { id: "item-dono", label: "Passas a ser dono de uma parte da empresa", correctCategoryId: "acao" },
            { id: "item-cupao", label: "Recebes um cupão todos os anos", correctCategoryId: "obrigacao" },
            { id: "item-data", label: "Há uma data marcada para te devolverem o dinheiro", correctCategoryId: "obrigacao" },
            { id: "item-dividendo", label: "Podes receber dividendos, se houver lucro", correctCategoryId: "acao" },
            { id: "item-estado", label: "Emprestas dinheiro a um Estado", correctCategoryId: "obrigacao" },
            { id: "item-ultimo", label: "Se a empresa falir, és dos últimos a receber", correctCategoryId: "acao" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "Uma obrigação de 500 € paga um cupão de 4% durante 3 anos. Quanto recebes ao todo, com a devolução?",
        options: [
          { id: "opt-a", label: "520 €" },
          { id: "opt-b", label: "512 €" },
          { id: "opt-c", label: "560 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "São 20 € por ano, 60 € em 3 anos, mais os 500 € devolvidos.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Uma empresa oferece um juro muito acima das outras. O que pode querer dizer?",
        options: [
          { id: "opt-a", label: "Que há mais risco de ela não pagar" },
          { id: "opt-b", label: "Que é mais segura" },
          { id: "opt-c", label: "Que não tem dívidas" },
        ],
        correctOptionId: "opt-a",
        explanation: "Quem inspira menos confiança tem de pagar mais para lhe emprestarem dinheiro.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Quem compra uma obrigação fica dono de uma parte da empresa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Fica credor: emprestou dinheiro. Donos são os acionistas.",
      },
    ],
  },
  moduloHtml,
);
