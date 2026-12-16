import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 7.º ano — "Juros compostos". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "juros-compostos",
    title: "Juros compostos",
    description: "Como os juros também ganham juros.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-bola-de-neve",
        type: "compound-interest",
        title: "Quanto vale a bola de neve?",
        instructions:
          "Com juro simples, ganhas 100 € por ano. Com juro composto, calcula 10% sobre o total de cada ano. Escreve a diferença entre os dois ao fim de 3 anos. Podes usar a calculadora.",
        config: {
          scenarioLabel:
            "A Noémia põe 1000 € a render 10% ao ano, durante 3 anos. A taxa é inventada e muito alta, só para as contas serem fáceis.",
          capitalCents: 100000,
          ratePercent: 10,
          years: 3,
        },
      },
      {
        id: "atividade-simples-ou-composto",
        type: "classify",
        title: "Simples ou composto?",
        instructions: "Diz que tipo de juro está em cada frase.",
        config: {
          categories: [
            { id: "simples", label: "Juro simples" },
            { id: "composto", label: "Juro composto" },
          ],
          items: [
            { id: "item-mesmo-valor", label: "Ganha-se exatamente o mesmo todos os anos", correctCategoryId: "simples" },
            { id: "item-juntam-se", label: "Os juros juntam-se ao capital e também rendem", correctCategoryId: "composto" },
            { id: "item-levantar", label: "Levantas os juros no fim de cada ano", correctCategoryId: "simples" },
            { id: "item-20-2040", label: "20 € no 1.º ano e 20,40 € no 2.º ano", correctCategoryId: "composto" },
            { id: "item-bola", label: "Cresce cada vez mais depressa, como uma bola de neve", correctCategoryId: "composto" },
            { id: "item-inicial", label: "Conta só o dinheiro posto no início", correctCategoryId: "simples" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Tens 200 € a 5% ao ano, com juro composto. Quanto tens ao fim de 2 anos?",
        options: [
          { id: "opt-a", label: "210 €" },
          { id: "opt-b", label: "220 €" },
          { id: "opt-c", label: "220,50 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "No 1.º ano ficas com 210 €. No 2.º ano, 5% de 210 € são 10,50 €, e 210 € + 10,50 € = 220,50 €.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "Pela regra dos 72, quantos anos demora o dinheiro a duplicar a 4% ao ano?",
        options: [
          { id: "opt-a", label: "18 anos" },
          { id: "opt-b", label: "25 anos" },
          { id: "opt-c", label: "36 anos" },
        ],
        correctOptionId: "opt-a",
        explanation: "72 a dividir por 4 dá 18 anos. É uma estimativa.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Com juro composto, uma dívida que não se paga cresce cada vez mais depressa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Passam a pagar-se juros sobre os juros em atraso.",
      },
    ],
  },
  moduloHtml,
);
