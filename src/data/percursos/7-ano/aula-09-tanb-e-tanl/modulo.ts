import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 7.º ano — "TANB e TANL". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "tanb-e-tanl",
    title: "TANB e TANL",
    description: "Juro bruto, imposto e juro líquido.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-dos-juros",
        type: "match-pairs",
        title: "Bruto ou líquido?",
        instructions: "Um depósito de 1000 € tem uma TANB de 3%. Liga cada palavra ao valor certo.",
        config: {
          pairs: [
            { id: "par-tanb", term: "TANB", definition: "3%, a taxa do anúncio" },
            { id: "par-tanl", term: "TANL", definition: "2,16%, a taxa depois do imposto" },
            { id: "par-bruto", term: "Juro bruto", definition: "30 €, antes do imposto" },
            { id: "par-imposto", term: "Imposto", definition: "8,40 €, que o banco entrega ao Estado" },
            { id: "par-liquido", term: "Juro líquido", definition: "21,60 €, o que fica para ti" },
          ],
        },
      },
      {
        id: "atividade-fim-do-deposito",
        type: "balance",
        title: "O fim do depósito",
        instructions:
          "A Olívia depositou 2000 € durante um ano, com TANB de 2,5%. Diz se cada movimento é uma entrada ou uma saída e calcula com quanto fica. Não te esqueças dos 2000 € iniciais.",
        config: {
          startingBalanceCents: 200000,
          movements: [
            { id: "mov-juro-bruto", label: "Juro bruto (2000 × 0,025)", amountCents: 5000, correctType: "receita" },
            { id: "mov-imposto", label: "Imposto sobre os juros (50 × 0,28)", amountCents: 1400, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Um depósito rende 100 € de juros brutos. Com 28% de imposto, quanto recebes?",
        options: [
          { id: "opt-a", label: "28 €" },
          { id: "opt-b", label: "100 €" },
          { id: "opt-c", label: "72 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "O imposto é 100 × 0,28 = 28 €. Ficam 100 € − 28 € = 72 €.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "O banco A oferece 3% TANB e o banco B oferece 2,5% TANL. Qual rende mais depois do imposto?",
        options: [
          { id: "opt-a", label: "O banco A" },
          { id: "opt-b", label: "O banco B" },
          { id: "opt-c", label: "Rendem o mesmo" },
        ],
        correctOptionId: "opt-b",
        explanation: "A TANL do banco A é 3 × 0,72 = 2,16%, menos do que os 2,5% do banco B.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "O imposto de 28% é cobrado sobre todo o dinheiro que está no depósito.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O imposto é só sobre os juros.",
      },
    ],
  },
  moduloHtml,
);
