import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 9.º ano — "Investimentos-milagre". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "investimentos-milagre",
    title: "Investimentos-milagre",
    description: "Esquemas em pirâmide e promessas falsas.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-rondas-da-piramide",
        type: "match-pairs",
        title: "A pirâmide não para de crescer",
        instructions:
          "Numa pirâmide começada por uma pessoa, cada participante tem de trazer 4 pessoas novas. Liga cada ronda ao número de pessoas que têm de entrar.",
        config: {
          pairs: [
            { id: "par-ronda-1", term: "1.ª ronda", definition: "4 pessoas" },
            { id: "par-ronda-2", term: "2.ª ronda", definition: "16 pessoas" },
            { id: "par-ronda-3", term: "3.ª ronda", definition: "64 pessoas" },
            { id: "par-ronda-4", term: "4.ª ronda", definition: "256 pessoas" },
            { id: "par-ronda-5", term: "5.ª ronda", definition: "1024 pessoas" },
          ],
        },
      },
      {
        id: "atividade-sinal-de-burla",
        type: "classify",
        title: "Normal ou sinal de burla?",
        instructions: "Lê cada frase e decide se é normal num investimento ou se deves fugir.",
        config: {
          categories: [
            { id: "normal", label: "Normal" },
            { id: "burla", label: "Sinal de burla" },
          ],
          items: [
            { id: "item-garantido", label: "\"Lucro de 20% ao mês, garantido\"", correctCategoryId: "burla" },
            { id: "item-aviso", label: "\"Pode perder parte do dinheiro que investir\"", correctCategoryId: "normal" },
            { id: "item-amigos", label: "\"Ganhas 50 € por cada amigo que puser dinheiro\"", correctCategoryId: "burla" },
            { id: "item-hoje", label: "\"Só há vagas até à meia-noite\"", correctCategoryId: "burla" },
            { id: "item-documento", label: "\"Leia o documento com os custos e os riscos antes de decidir\"", correctCategoryId: "normal" },
            { id: "item-taxa", label: "\"Paga 80 € para desbloquear os teus ganhos\"", correctCategoryId: "burla" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Num esquema em pirâmide, de onde vem o dinheiro pago aos primeiros?",
        options: [
          { id: "opt-a", label: "Dos lucros da bolsa" },
          { id: "opt-b", label: "Do dinheiro de quem entra depois" },
          { id: "opt-c", label: "Do Banco de Portugal" },
        ],
        correctOptionId: "opt-b",
        explanation: "Quando deixa de entrar gente nova, acaba o dinheiro e o esquema cai.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "Um amigo mostra-te que já recebeu dinheiro de um site de investimento. O que fazes?",
        options: [
          { id: "opt-a", label: "Entras depressa, antes que acabe" },
          { id: "opt-b", label: "Pões pouco, para experimentar" },
          { id: "opt-c", label: "Confirmas se a empresa está autorizada pela CMVM" },
        ],
        correctOptionId: "opt-c",
        explanation: "Os primeiros costumam receber, e é assim que o esquema ganha confiança.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Se um investimento é garantido e rende muito, é uma boa oportunidade.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Muito lucro sem risco não existe. É o sinal de burla mais comum.",
      },
    ],
  },
  moduloHtml,
);
