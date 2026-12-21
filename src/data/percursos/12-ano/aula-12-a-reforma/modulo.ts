import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 12.º ano — "A reforma". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "a-reforma",
    title: "A reforma",
    description: "Pensão pública e PPR.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-poupar-para-a-reforma",
        type: "retirement-sim",
        title: "A poupança do Ezequias",
        instructions:
          "A 4% ao ano, durante 40 anos, cada 10 € por mês transformam-se em cerca de 11 859 €. Usa este valor para estimares quanto junta o Ezequias com 50 € por mês. Depois vê quanto valeria em preços de hoje.",
        config: {
          scenarioLabel: "O Ezequias começa aos 27 anos, com 50 € por mês, a uma taxa de exemplo de 4% ao ano.",
          currentAge: 27,
          retirementAge: 67,
          monthlyContributionCents: 5000,
          annualReturnRatePercent: 4,
          annualInflationPercent: 2,
        },
      },
      {
        id: "atividade-pensao-ou-ppr",
        type: "classify",
        title: "Pensão pública ou PPR?",
        instructions: "Diz de que fala cada frase.",
        config: {
          categories: [
            { id: "pensao", label: "Pensão pública" },
            { id: "ppr", label: "PPR" },
          ],
          items: [
            { id: "item-descontos", label: "Vem dos 11% descontados no salário", correctCategoryId: "pensao" },
            { id: "item-escolho", label: "Escolho quanto entrego e em que banco", correctCategoryId: "ppr" },
            { id: "item-idade", label: "Em 2026, a idade normal é de 66 anos e 9 meses", correctCategoryId: "pensao" },
            { id: "item-deduz", label: "Posso deduzir 20% do que entrego, até um limite", correctCategoryId: "ppr" },
            { id: "item-comissao", label: "Cobra comissões, que devo comparar", correctCategoryId: "ppr" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Tens 25 anos, pagas IRS e entregas 1500 € num PPR. Quanto podes deduzir, no máximo?",
        options: [
          { id: "opt-a", label: "1500 €" },
          { id: "opt-b", label: "300 €" },
          { id: "opt-c", label: "400 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "20% de 1500 € são 300 €. Os 400 € são o limite, para quem entrega 2000 €.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "O que deves ter antes de fazeres um PPR?",
        options: [
          { id: "opt-a", label: "Um fundo de emergência" },
          { id: "opt-b", label: "Um cartão de crédito" },
          { id: "opt-c", label: "50 anos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Levantar um PPR antes do tempo pode sair caro. O imprevisto paga-se com outra poupança.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Todos os PPR garantem que nunca perdes dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Só alguns têm capital garantido. Lê a ficha antes de assinares.",
      },
    ],
  },
  moduloHtml,
);
