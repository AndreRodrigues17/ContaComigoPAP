import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 9.º ano — "Impostos diretos e indiretos". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "impostos-diretos-e-indiretos",
    title: "Impostos diretos e indiretos",
    description: "Sobre o que se ganha e sobre o que se gasta.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-direto-ou-indireto",
        type: "classify",
        title: "Direto ou indireto?",
        instructions: "O imposto é sobre o que se ganha ou tem (direto) ou sobre o que se gasta (indireto)?",
        config: {
          categories: [
            { id: "direto", label: "Direto" },
            { id: "indireto", label: "Indireto" },
          ],
          items: [
            { id: "item-irs", label: "IRS descontado no salário", correctCategoryId: "direto" },
            { id: "item-iva", label: "IVA de umas sapatilhas", correctCategoryId: "indireto" },
            { id: "item-gasolina", label: "Imposto incluído no preço da gasolina", correctCategoryId: "indireto" },
            { id: "item-irc", label: "IRC sobre o lucro de uma fábrica", correctCategoryId: "direto" },
            { id: "item-imi", label: "IMI de um apartamento", correctCategoryId: "direto" },
            { id: "item-tabaco", label: "Imposto sobre o tabaco", correctCategoryId: "indireto" },
          ],
        },
      },
      {
        id: "atividade-calcular-os-dois",
        type: "tax-calculator",
        title: "Calcula um de cada",
        instructions:
          "Primeiro calcula o IVA, um imposto indireto. Depois calcula o IRS por escalões, um imposto direto: soma o imposto de cada parte do rendimento.",
        config: {
          vat: { productLabel: "Mochila", priceWithoutVatCents: 5000, vatRatePercent: 23 },
          irs: {
            incomeLabel: "Cláudio, trabalhador numa oficina",
            incomeCents: 1400000,
            brackets: [
              { upToCents: 800000, ratePercent: 10 },
              { upToCents: 2000000, ratePercent: 20 },
              { upToCents: null, ratePercent: 30 },
            ],
          },
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Os escalões são 10% até 8000 € e 20% acima disso. Quanto imposto paga quem ganha 10 000 €?",
        options: [
          { id: "opt-a", label: "1000 €" },
          { id: "opt-b", label: "1200 €" },
          { id: "opt-c", label: "2000 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "10% de 8000 € são 800 €, e 20% dos outros 2000 € são 400 €. Total: 1200 €.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Qual destes é um imposto indireto?",
        options: [
          { id: "opt-a", label: "O IVA" },
          { id: "opt-b", label: "O IRS" },
          { id: "opt-c", label: "O IMI" },
        ],
        correctOptionId: "opt-a",
        explanation: "O IVA paga-se quando se gasta, e vem dentro do preço.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Se um aumento te fizer subir de escalão de IRS, passas a pagar a taxa mais alta sobre o rendimento todo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A taxa mais alta só se aplica à parte que passa o limite.",
      },
    ],
  },
  moduloHtml,
);
