import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 1 do 2.º Ciclo — "De onde vem o dinheiro?".
 * Reutiliza a atividade "classify" já criada na Fase 2.
 */
export const modulo1: Module = buildModule(
  {
    id: "de-onde-vem-o-dinheiro",
    title: "De onde vem o dinheiro?",
    description: "Descobre as diferentes origens do dinheiro e a diferença entre receber e gastar.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-entra-sai",
        type: "classify",
        title: "Dinheiro que entra ou dinheiro que sai?",
        instructions: "Classifica cada situação como dinheiro que entra ou dinheiro que sai.",
        config: {
          categories: [
            { id: "entra", label: "Dinheiro que entra" },
            { id: "sai", label: "Dinheiro que sai" },
          ],
          items: [
            { id: "item-salario", label: "O pai recebe o salário do trabalho", correctCategoryId: "entra" },
            { id: "item-compra-ténis", label: "Comprar uns ténis novos", correctCategoryId: "sai" },
            { id: "item-mesada", label: "Receber a mesada semanal", correctCategoryId: "entra" },
            { id: "item-cinema", label: "Pagar o bilhete de cinema", correctCategoryId: "sai" },
            { id: "item-prenda-dinheiro", label: "Receber dinheiro de prenda de anos", correctCategoryId: "entra" },
            { id: "item-lanche", label: "Comprar o lanche na escola", correctCategoryId: "sai" },
            { id: "item-poupanca-juros", label: "Receber juros de uma poupança", correctCategoryId: "entra" },
            { id: "item-renda", label: "Pagar a renda da casa", correctCategoryId: "sai" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Qual destas é uma fonte de rendimento?",
        options: [
          { id: "opt-a", label: "Pagar o autocarro" },
          { id: "opt-b", label: "Receber a mesada" },
          { id: "opt-c", label: "Comprar um caderno" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Receber a mesada é rendimento: é dinheiro que entra.",
      },
      {
        id: "pergunta-1-2",
        type: "true-false",
        prompt: "Um salário é a única forma de rendimento que existe.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! Também há rendimento vindo de mesadas, prendas ou juros de poupanças, por exemplo.",
      },
      {
        id: "pergunta-1-3",
        type: "multiple-choice",
        prompt: "Comprar um livro é um exemplo de:",
        options: [
          { id: "opt-a", label: "Dinheiro que entra" },
          { id: "opt-b", label: "Dinheiro que sai" },
          { id: "opt-c", label: "Um salário" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Comprar algo é sempre dinheiro que sai.",
      },
      {
        id: "pergunta-1-4",
        type: "true-false",
        prompt: "Todos os trabalhos têm valor, mesmo com salários diferentes.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Certo! Cada profissão contribui de forma diferente, mas todas têm valor.",
      },
    ],
  },
  moduloHtml,
);
