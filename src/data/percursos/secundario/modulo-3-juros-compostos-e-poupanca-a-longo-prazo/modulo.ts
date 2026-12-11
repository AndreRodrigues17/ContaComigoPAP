import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 3 do Ensino Secundário — "Juros compostos e poupança a longo prazo".
 * Nova atividade "compound-interest": comparador juro simples vs. composto,
 * com fórmula, tabela ano a ano e gráfico de duas linhas.
 */
export const modulo3: Module = buildModule(
  {
    id: "juros-compostos-e-poupanca-a-longo-prazo",
    title: "Juros compostos e poupança a longo prazo",
    description: "Juro simples vs. composto, capitalização, o efeito do tempo e a regra dos 72.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-juro-composto",
        type: "compound-interest",
        title: "Juro simples vs. juro composto",
        instructions:
          "O Diogo colocou 2000 € numa conta a render 6% ao ano, durante 10 anos. Compara quanto rende a mais com juro composto.",
        config: {
          scenarioLabel: "2000 € a uma taxa de 6% ao ano, durante 10 anos, sem entradas mensais.",
          capitalCents: 200000,
          ratePercent: 6,
          years: 10,
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Qual é a principal diferença entre juro simples e juro composto?",
        options: [
          { id: "opt-a", label: "No composto, os juros também passam a render juros; no simples, não" },
          { id: "opt-b", label: "São exatamente a mesma coisa" },
          { id: "opt-c", label: "O juro simples rende sempre mais do que o composto" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! No juro composto, os juros acumulados passam a fazer parte do capital que rende juros.",
      },
      {
        id: "pergunta-3-2",
        type: "true-false",
        prompt: "Começar a poupar mais cedo, mesmo com valores pequenos, pode fazer uma grande diferença a longo prazo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! O efeito do juro composto ao longo do tempo é maior quanto mais cedo se começa.",
      },
      {
        id: "pergunta-3-3",
        type: "multiple-choice",
        prompt: "Usando a regra dos 72, quantos anos demora (aproximadamente) a duplicar um capital a uma taxa de 8% ao ano?",
        options: [
          { id: "opt-a", label: "9 anos" },
          { id: "opt-b", label: "18 anos" },
          { id: "opt-c", label: "72 anos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! 72 ÷ 8 = 9 anos, aproximadamente.",
      },
    ],
  },
  moduloHtml,
);
