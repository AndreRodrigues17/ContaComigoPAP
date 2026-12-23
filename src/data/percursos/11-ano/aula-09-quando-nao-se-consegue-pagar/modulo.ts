import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 11.º ano — "Quando não se consegue pagar". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "quando-nao-se-consegue-pagar",
    title: "Quando não se consegue pagar",
    description: "Juros de mora, PERSI e penhora.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-em-que-fase-esta",
        type: "classify",
        title: "Em que fase está?",
        instructions: "Lê cada situação e diz em que fase está a pessoa.",
        config: {
          categories: [
            { id: "antes", label: "Antes de falhar" },
            { id: "persi", label: "PERSI" },
            { id: "penhora", label: "Penhora" },
          ],
          items: [
            { id: "item-avisa", label: "Ainda não falhou nenhuma prestação e avisa que vai ter dificuldades", correctCategoryId: "antes" },
            { id: "item-45", label: "Tem 45 dias de atraso e o banco pede-lhe documentos para propor um acordo", correctCategoryId: "persi" },
            { id: "item-salario", label: "O tribunal manda reter parte do salário", correctCategoryId: "penhora" },
            { id: "item-tribunal", label: "O banco não pode ir para tribunal enquanto durar", correctCategoryId: "persi" },
            { id: "item-prazo", label: "Pede mais prazo porque o contrato de trabalho acaba no mês que vem", correctCategoryId: "antes" },
          ],
        },
      },
      {
        id: "atividade-quanto-se-penhora",
        type: "match-pairs",
        title: "Quanto podem penhorar?",
        instructions:
          "Usa a regra geral: no máximo um terço do salário líquido, e a pessoa fica sempre com pelo menos 920 €. Liga cada salário ao valor.",
        config: {
          pairs: [
            { id: "par-1800", term: "Salário líquido de 1800 €", definition: "600 €" },
            { id: "par-1500", term: "Salário líquido de 1500 €", definition: "500 €" },
            { id: "par-1100", term: "Salário líquido de 1100 €", definition: "180 €" },
            { id: "par-900", term: "Salário líquido de 900 €", definition: "0 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Sabes que no próximo mês não vais conseguir pagar a prestação. O que fazes?",
        options: [
          { id: "opt-a", label: "Esperas que o banco repare" },
          { id: "opt-b", label: "Falas já com o banco e pedes uma solução" },
          { id: "opt-c", label: "Usas o cartão de crédito para pagar" },
        ],
        correctOptionId: "opt-b",
        explanation: "Antes de falhar há mais soluções, e não há juros de mora nem registo de atraso.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "Uma prestação de 200 € está em atraso e o banco cobra a comissão máxima de 4%. Quanto é a comissão?",
        options: [
          { id: "opt-a", label: "8 €" },
          { id: "opt-b", label: "4 €" },
          { id: "opt-c", label: "80 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "200 × 0,04 = 8 €. A isto juntam-se os juros de mora.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "Durante o PERSI, o banco pode levar o cliente a tribunal por causa desse atraso.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Enquanto o procedimento dura, o banco tem de tentar resolver sem tribunal.",
      },
    ],
  },
  moduloHtml,
);
