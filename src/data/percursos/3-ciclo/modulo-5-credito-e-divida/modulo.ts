import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 5 do 3.º Ciclo — "Crédito e dívida".
 * Duas atividades: "installments" (nova, pagar já vs. prestações) e
 * "classify" (reutilizada) para classificar situações em "Crédito
 * prudente" / "Crédito arriscado" — é uma variante direta de "classify",
 * sem necessidade de um componente novo ("scenario-judge").
 */
export const modulo5: Module = buildModule(
  {
    id: "credito-e-divida",
    title: "Crédito e dívida",
    description: "O custo real de comprar a prestações e como distinguir crédito prudente de crédito arriscado.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-pagar-ja-ou-prestacoes",
        type: "installments",
        title: "Pagar já ou a prestações?",
        instructions: "Compara as duas formas de pagar o mesmo telemóvel e escolhe a mais barata no total.",
        config: {
          productLabel: "Telemóvel",
          cashPriceCents: 30000,
          installmentsCount: 10,
          installmentAmountCents: 3300,
        },
      },
      {
        id: "atividade-credito-prudente-arriscado",
        type: "classify",
        title: "Crédito prudente ou arriscado?",
        instructions: "Classifica cada situação como \"Crédito prudente\" ou \"Crédito arriscado\".",
        config: {
          categories: [
            { id: "prudente", label: "Crédito prudente" },
            { id: "arriscado", label: "Crédito arriscado" },
          ],
          items: [
            {
              id: "sit-paga-fim-mes",
              label: "Usar o cartão de crédito só para uma compra que já se sabe pagar no fim do mês.",
              correctCategoryId: "prudente",
            },
            {
              id: "sit-varias-compras",
              label: "Acumular várias compras \"pague depois\" sem verificar o total que já se deve.",
              correctCategoryId: "arriscado",
            },
            {
              id: "sit-emprestimo-claro",
              label: "Pedir dinheiro emprestado a um amigo, combinando claramente quando se devolve.",
              correctCategoryId: "prudente",
            },
            {
              id: "sit-prestacoes-sem-calcular",
              label: "Comprar a prestações sem calcular se o orçamento mensal aguenta esse valor extra.",
              correctCategoryId: "arriscado",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Qual é a principal diferença entre um cartão de débito e um cartão de crédito?",
        options: [
          { id: "opt-a", label: "No débito o dinheiro sai logo; no crédito fica registado como dívida a pagar depois" },
          { id: "opt-b", label: "São exatamente a mesma coisa" },
          { id: "opt-c", label: "O cartão de crédito nunca tem juros" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! No débito o dinheiro sai logo da conta; no crédito fica como uma dívida a pagar mais tarde.",
      },
      {
        id: "pergunta-5-2",
        type: "true-false",
        prompt: "Comprar a prestações costuma custar, no total, mais do que pagar a pronto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! As prestações costumam incluir juros, que aumentam o custo total.",
      },
      {
        id: "pergunta-5-3",
        type: "multiple-choice",
        prompt: "Qual destas atitudes mostra capacidade de pagamento responsável?",
        options: [
          { id: "opt-a", label: "Só comprar a crédito depois de verificar se se consegue pagar sem aperto" },
          { id: "opt-b", label: "Comprar tudo o que se quer e pensar no pagamento depois" },
          { id: "opt-c", label: "Ignorar quanto já se deve em compras anteriores" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! Verificar antes se se consegue pagar é a base de um crédito responsável.",
      },
    ],
  },
  moduloHtml,
);
