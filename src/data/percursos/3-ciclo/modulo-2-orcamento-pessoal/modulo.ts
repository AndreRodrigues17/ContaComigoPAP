import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 2 do 3.º Ciclo — "Orçamento pessoal".
 * Reutiliza a atividade "budget-planner" (já usada no 2.º Ciclo), agora
 * com um rendimento maior e categorias mais próximas da vida de um
 * adolescente com um trabalho de verão.
 */
export const modulo2: Module = buildModule(
  {
    id: "orcamento-pessoal",
    title: "Orçamento pessoal",
    description: "Organiza rendimentos e despesas, fixas e variáveis, num orçamento mais completo.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-orcamento-verao",
        type: "budget-planner",
        title: "O orçamento do trabalho de verão",
        instructions:
          "O Gonçalo ganhou 300 € no trabalho de verão. Distribui o valor pelas categorias, sem ultrapassar os limites definidos.",
        config: {
          totalCents: 30000,
          categories: [
            { id: "despesas-fixas", label: "Despesas fixas", maxCents: 6000 },
            { id: "despesas-variaveis", label: "Despesas variáveis" },
            { id: "poupanca", label: "Poupança" },
            { id: "ajudar-em-casa", label: "Ajudar em casa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Qual destas é uma despesa fixa?",
        options: [
          { id: "opt-a", label: "Passe de transportes, com o mesmo valor todos os meses" },
          { id: "opt-b", label: "Sair com amigos ao fim de semana" },
          { id: "opt-c", label: "Comprar uma prenda de aniversário" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! As despesas fixas repetem-se com o mesmo valor todos os meses.",
      },
      {
        id: "pergunta-2-2",
        type: "true-false",
        prompt: "A regra 50/30/20 é uma obrigação que todas as pessoas têm de seguir exatamente.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! É apenas um exemplo de referência — cada pessoa pode ajustar as percentagens.",
      },
      {
        id: "pergunta-2-3",
        type: "multiple-choice",
        prompt: "Se ganhas 100 € e gastas 70 € em despesas, qual é o teu saldo?",
        options: [
          { id: "opt-a", label: "30 € positivo" },
          { id: "opt-b", label: "170 € positivo" },
          { id: "opt-c", label: "30 € negativo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! 100 € − 70 € = 30 €, um saldo positivo.",
      },
    ],
  },
  moduloHtml,
);
