import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 11.º ano — "Taxa fixa ou variável". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "taxa-fixa-ou-variavel",
    title: "Taxa fixa ou variável",
    description: "Euribor e spread.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-euribor-mais-spread",
        type: "match-pairs",
        title: "Soma a Euribor e o spread",
        instructions: "Calcula a taxa de cada crédito (valores de exemplo) e liga-a ao resultado.",
        config: {
          pairs: [
            { id: "par-1", term: "Euribor 2,5% + spread 0,8%", definition: "3,3%" },
            { id: "par-2", term: "Euribor 2,9% + spread 0,7%", definition: "3,6%" },
            { id: "par-3", term: "Euribor desce de 2,9% para 2,1%, com spread 0,7%", definition: "2,8%" },
            { id: "par-4", term: "Taxa fixa de 3,4%, e a Euribor sobe 1 ponto", definition: "3,4%" },
          ],
        },
      },
      {
        id: "atividade-fixa-variavel-mista",
        type: "classify",
        title: "Fixa, variável ou mista?",
        instructions: "Diz que tipo de taxa corresponde a cada frase.",
        config: {
          categories: [
            { id: "fixa", label: "Fixa" },
            { id: "variavel", label: "Variável" },
            { id: "mista", label: "Mista" },
          ],
          items: [
            { id: "item-igual", label: "Pago o mesmo durante os 30 anos", correctCategoryId: "fixa" },
            { id: "item-revista", label: "A prestação é revista de 6 em 6 meses desde o início", correctCategoryId: "variavel" },
            { id: "item-cinco", label: "Durante 5 anos não muda, depois segue a Euribor", correctCategoryId: "mista" },
            { id: "item-desce", label: "Se a Euribor descer, pago logo menos na revisão seguinte", correctCategoryId: "variavel" },
            { id: "item-folga", label: "Não tenho folga e não quero nenhuma surpresa até ao fim", correctCategoryId: "fixa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Que parte da taxa variável podes negociar com o banco?",
        options: [
          { id: "opt-a", label: "O spread" },
          { id: "opt-b", label: "A Euribor" },
          { id: "opt-c", label: "Nenhuma" },
        ],
        correctOptionId: "opt-a",
        explanation: "O spread é a margem do banco. A Euribor é igual para todos.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "A prestação subiu de 506 € para 608 €. Quanto se paga a mais num ano?",
        options: [
          { id: "opt-a", label: "102 €" },
          { id: "opt-b", label: "608 €" },
          { id: "opt-c", label: "1224 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "São 102 € por mês, e 102 × 12 = 1224 €.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "A taxa fixa é sempre a mais barata.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Dá segurança, mas se a Euribor descer podes pagar mais do que os outros.",
      },
    ],
  },
  moduloHtml,
);
