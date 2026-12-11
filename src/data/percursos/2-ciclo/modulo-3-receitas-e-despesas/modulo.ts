import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 3 do 2.º Ciclo — "Receitas e despesas".
 * Usa a atividade "balance" (classificação de movimentos + cálculo de saldo).
 */
export const modulo3: Module = buildModule(
  {
    id: "receitas-e-despesas",
    title: "Receitas e despesas",
    description: "Aprende a distinguir receitas de despesas e a calcular o saldo do mês.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-saldo-mes",
        type: "balance",
        title: "O mês da Sara",
        instructions:
          "Classifica cada movimento como receita ou despesa e depois escreve o saldo final do mês (receitas menos despesas).",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-mesada", label: "Mesada recebida", amountCents: 2000, correctType: "receita" },
            { id: "mov-lanche", label: "Lanches na escola", amountCents: 600, correctType: "despesa" },
            { id: "mov-prenda", label: "Prenda de aniversário da avó", amountCents: 1000, correctType: "receita" },
            { id: "mov-cinema", label: "Bilhete de cinema", amountCents: 500, correctType: "despesa" },
            { id: "mov-jogo", label: "Jogo de tabuleiro", amountCents: 800, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Como se calcula o saldo?",
        options: [
          { id: "opt-a", label: "Receitas + Despesas" },
          { id: "opt-b", label: "Receitas − Despesas" },
          { id: "opt-c", label: "Despesas − Receitas" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! O saldo é sempre receitas menos despesas.",
      },
      {
        id: "pergunta-3-2",
        type: "true-false",
        prompt: "Um passe de autocarro que custa sempre o mesmo valor todos os meses é uma despesa fixa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! As despesas fixas repetem-se com o mesmo valor todos os meses.",
      },
      {
        id: "pergunta-3-3",
        type: "multiple-choice",
        prompt: "Se recebes 15 € e gastas 20 €, qual é o teu saldo?",
        options: [
          { id: "opt-a", label: "5 € positivo" },
          { id: "opt-b", label: "35 € positivo" },
          { id: "opt-c", label: "5 € negativo" },
        ],
        correctOptionId: "opt-c",
        explanation: "Muito bem! 15 € − 20 € = −5 €, ou seja, um saldo negativo de 5 €.",
      },
    ],
  },
  moduloHtml,
);
