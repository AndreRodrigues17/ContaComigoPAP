import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 6.º ano — "Juros simples". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "juros-simples",
    title: "Juros simples",
    description: "Calcular os juros de um depósito.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-calcular-juros",
        type: "simple-interest",
        title: "Calcular os juros",
        instructions: "Usa a fórmula juros = capital × taxa × anos. Lembra-te de que 3% = 0,03.",
        config: {
          scenarioLabel: "Depositas 250 € num depósito a prazo com taxa de 3% ao ano, durante 4 anos.",
          capitalCents: 25000,
          ratePercent: 3,
          years: 4,
        },
      },
      {
        id: "atividade-numeros-dos-juros",
        type: "match-pairs",
        title: "Os números dos juros",
        instructions: "Liga cada palavra ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-capital", term: "Capital", definition: "O dinheiro que depositas" },
            { id: "par-taxa", term: "Taxa de juro", definition: "A percentagem paga por ano" },
            { id: "par-prazo", term: "Prazo", definition: "Quanto tempo o dinheiro fica no banco" },
            { id: "par-valor-final", term: "Valor final", definition: "Capital mais juros" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "200 € a 3% ao ano durante 2 anos. Quanto se recebe de juros?",
        options: [
          { id: "opt-a", label: "6 €" },
          { id: "opt-b", label: "12 €" },
          { id: "opt-c", label: "60 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "200 × 0,03 × 2 = 12 €.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "Como se escreve 4% para fazer a conta?",
        options: [
          { id: "opt-a", label: "4" },
          { id: "opt-b", label: "0,4" },
          { id: "opt-c", label: "0,04" },
        ],
        correctOptionId: "opt-c",
        explanation: "4 a dividir por 100 dá 0,04.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Nos juros simples, os juros de cada ano calculam-se sempre sobre o capital inicial.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Por isso os juros são iguais em todos os anos.",
      },
    ],
  },
  moduloHtml,
);
