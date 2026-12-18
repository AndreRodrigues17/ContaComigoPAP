import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 9.º ano — "O primeiro trabalho". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "o-primeiro-trabalho",
    title: "O primeiro trabalho",
    description: "Trabalho de estudante e de verão.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-aceitas-ou-nao",
        type: "classify",
        title: "Aceitas esta proposta?",
        instructions: "Tens 16 anos e andas na escola. Decide o que fazes com cada proposta.",
        config: {
          categories: [
            { id: "aceitar", label: "Pode ser" },
            { id: "recusar", label: "Recuso" },
          ],
          items: [
            { id: "item-loja", label: "Loja, 20 horas por semana em julho, com contrato e seguro", correctCategoryId: "aceitar" },
            { id: "item-bar", label: "Bar, das 23 h às 4 h", correctCategoryId: "recusar" },
            { id: "item-pagar", label: "Trabalho em casa: pagas 60 € pelo material para começar", correctCategoryId: "recusar" },
            { id: "item-biblioteca", label: "Arrumar livros nas férias, 6 € por hora, com recibo", correctCategoryId: "aceitar" },
            { id: "item-gratis", label: "Uma semana à experiência, sem receber", correctCategoryId: "recusar" },
            { id: "item-telhado", label: "Arranjar telhados, com um seguro \"que se trata depois\"", correctCategoryId: "recusar" },
          ],
        },
      },
      {
        id: "atividade-quanto-ganha",
        type: "match-pairs",
        title: "Quanto se ganha?",
        instructions: "Multiplica as horas pelo valor de cada hora e liga cada trabalho ao total bruto.",
        config: {
          pairs: [
            { id: "par-gelataria", term: "20 horas a 6 € por hora", definition: "120 €" },
            { id: "par-festival", term: "3 dias de 8 horas a 7 € por hora", definition: "168 €" },
            { id: "par-loja", term: "4 semanas de 15 horas a 6 € por hora", definition: "360 €" },
            { id: "par-explicacoes", term: "10 horas a 9 € por hora", definition: "90 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "Em geral, a partir de que idade se pode trabalhar em Portugal?",
        options: [
          { id: "opt-a", label: "16 anos" },
          { id: "opt-b", label: "13 anos" },
          { id: "opt-c", label: "21 anos" },
        ],
        correctOptionId: "opt-a",
        explanation: "É preciso também estar a estudar ou ter acabado a escolaridade obrigatória.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Trabalhas 5 dias, 6 horas por dia, a 6,50 € por hora. Quanto ganhas?",
        options: [
          { id: "opt-a", label: "39 €" },
          { id: "opt-b", label: "156 €" },
          { id: "opt-c", label: "195 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "5 × 6 = 30 horas, e 30 × 6,50 € = 195 €.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Num trabalho de verão, o patrão não precisa de ter seguro de acidentes para ti.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O seguro de acidentes de trabalho é obrigatório, mesmo por poucas semanas.",
      },
    ],
  },
  moduloHtml,
);
