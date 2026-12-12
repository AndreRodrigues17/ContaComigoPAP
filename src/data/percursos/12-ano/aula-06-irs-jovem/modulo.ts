import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 12.º ano — "IRS Jovem". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "irs-jovem",
    title: "IRS Jovem",
    description: "O benefício nos primeiros anos de trabalho.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-quanto-fica-isento",
        type: "match-pairs",
        title: "Quanto fica isento?",
        instructions: "A Petra ganha 16 000 € por ano. Calcula a parte que não paga IRS em cada ano e liga-a ao valor.",
        config: {
          pairs: [
            { id: "par-1", term: "1.º ano de trabalho", definition: "16 000 € isentos" },
            { id: "par-3", term: "3.º ano de trabalho", definition: "12 000 € isentos" },
            { id: "par-6", term: "6.º ano de trabalho", definition: "8000 € isentos" },
            { id: "par-9", term: "9.º ano de trabalho", definition: "4000 € isentos" },
          ],
        },
      },
      {
        id: "atividade-pode-usar",
        type: "classify",
        title: "Pode usar o IRS Jovem?",
        instructions: "Lê cada caso, sobre o ano em causa, e decide.",
        config: {
          categories: [
            { id: "pode", label: "Pode" },
            { id: "nao-pode", label: "Não pode" },
          ],
          items: [
            { id: "item-22", label: "22 anos, primeiro emprego, declaração própria", correctCategoryId: "pode" },
            { id: "item-dependente", label: "19 anos, trabalho de verão, na declaração dos pais", correctCategoryId: "nao-pode" },
            { id: "item-37", label: "37 anos, primeiro emprego em Portugal", correctCategoryId: "nao-pode" },
            { id: "item-recibos", label: "26 anos, recibos verdes, 3.º ano de trabalho", correctCategoryId: "pode" },
            { id: "item-sem-curso", label: "24 anos, sem curso superior, 2.º ano na mesma fábrica", correctCategoryId: "pode" },
            { id: "item-12", label: "33 anos, no 12.º ano de trabalho com declaração própria", correctCategoryId: "nao-pode" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Estás no 4.º ano de trabalho. Que parte do rendimento está isenta de IRS?",
        options: [
          { id: "opt-a", label: "100%" },
          { id: "opt-b", label: "50%" },
          { id: "opt-c", label: "75%" },
        ],
        correctOptionId: "opt-c",
        explanation: "Do 2.º ao 4.º ano são 75%. Os 50% começam no 5.º.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Esqueceste-te de pedir o IRS Jovem à empresa. Perdeste o benefício desse ano?",
        options: [
          { id: "opt-a", label: "Não: ainda o podes escolher na declaração de IRS" },
          { id: "opt-b", label: "Sim, já não há nada a fazer" },
          { id: "opt-c", label: "Só se mudares de emprego" },
        ],
        correctOptionId: "opt-a",
        explanation: "O que adiantaste a mais volta no reembolso.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "Com 100% de isenção no 1.º ano, também não pagas Segurança Social.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A isenção é só de IRS. Os 11% pagam-se desde o primeiro salário.",
      },
    ],
  },
  moduloHtml,
);
