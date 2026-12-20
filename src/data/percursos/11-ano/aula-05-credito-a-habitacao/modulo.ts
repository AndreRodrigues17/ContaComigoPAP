import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 11.º ano — "Crédito à habitação". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "credito-a-habitacao",
    title: "Crédito à habitação",
    description: "Simular prestação, prazo e entrada.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-simular-a-casa",
        type: "loan-simulator",
        title: "A casa do Ulisses",
        instructions:
          "Com uma taxa de 3,5% em 30 anos, cada 10 000 € pedidos custam 44,90 € por mês. Usa esse valor para calculares a prestação do Ulisses. Depois vê o total de juros e o que acontece se a taxa subir.",
        config: {
          loanLabel: "Casa de 150 000 €, com entrada de 10%. O Ulisses pede 135 000 € a 30 anos.",
          principalCents: 13500000,
          annualRatePercent: 3.5,
          months: 360,
          downPaymentCents: 1500000,
          comparisonAnnualRatePercent: 4.5,
        },
      },
      {
        id: "atividade-entrada-e-custos",
        type: "match-pairs",
        title: "Quanto precisas de ter?",
        instructions:
          "Uma casa custa 180 000 €. O banco empresta 90% e os custos da compra são 6000 € (valor de exemplo). Liga cada pergunta ao valor.",
        config: {
          pairs: [
            { id: "par-emprestimo", term: "Quanto empresta o banco?", definition: "162 000 €" },
            { id: "par-entrada", term: "Qual é a entrada?", definition: "18 000 €" },
            { id: "par-total", term: "Quanto tens de ter, com os custos da compra?", definition: "24 000 €" },
            { id: "par-meses", term: "Em quantos meses lá chegas, a guardar 500 €?", definition: "48 meses" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "O que acontece quando aumentas o prazo do crédito?",
        options: [
          { id: "opt-a", label: "A prestação e o total descem" },
          { id: "opt-b", label: "A prestação sobe e o total desce" },
          { id: "opt-c", label: "A prestação desce e o total de juros sobe" },
        ],
        correctOptionId: "opt-c",
        explanation: "O dinheiro fica emprestado durante mais tempo, e os juros somam.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Uma casa custa 200 000 € e o banco empresta 90%. Qual é a entrada?",
        options: [
          { id: "opt-a", label: "20 000 €" },
          { id: "opt-b", label: "9000 €" },
          { id: "opt-c", label: "180 000 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Faltam 10%, e 200 000 × 0,10 = 20 000 €.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Nos primeiros anos, uma boa parte da prestação são juros.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. A dívida ainda é grande, e os juros calculam-se sobre ela.",
      },
    ],
  },
  moduloHtml,
);
