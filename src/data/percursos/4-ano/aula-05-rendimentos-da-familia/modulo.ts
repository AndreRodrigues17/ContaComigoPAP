import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 4.º ano — "Rendimentos da família". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "rendimentos-da-familia",
    title: "Rendimentos da família",
    description: "Salário, pensão e abono.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-rendimento",
        type: "classify",
        title: "Que rendimento é?",
        instructions: "Lê cada situação e diz se é um salário, uma pensão ou o abono de família.",
        config: {
          categories: [
            { id: "salario", label: "Salário" },
            { id: "pensao", label: "Pensão" },
            { id: "abono", label: "Abono" },
          ],
          items: [
            { id: "item-enfermeira", label: "A mãe é enfermeira e recebe no fim do mês", correctCategoryId: "salario" },
            { id: "item-avo-reformado", label: "O avô já não trabalha e recebe todos os meses", correctCategoryId: "pensao" },
            { id: "item-ajuda-filhos", label: "Ajuda do Estado por cada criança da família", correctCategoryId: "abono" },
            { id: "item-fabrica", label: "O pai trabalha numa fábrica e é pago todos os meses", correctCategoryId: "salario" },
            { id: "item-avo-reformada", label: "A avó reformou-se há 10 anos e continua a receber", correctCategoryId: "pensao" },
            { id: "item-livros", label: "Dinheiro do Estado que ajuda a pagar os livros dos filhos", correctCategoryId: "abono" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Como se chama todo o dinheiro que entra numa casa?",
        options: [
          { id: "opt-a", label: "Rendimento" },
          { id: "opt-b", label: "Troco" },
          { id: "opt-c", label: "Despesa" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Salários, pensões e abonos são todos rendimentos.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Quem costuma receber uma pensão de reforma?",
        options: [
          { id: "opt-a", label: "Os alunos da escola" },
          { id: "opt-b", label: "As pessoas que já deixaram de trabalhar" },
          { id: "opt-c", label: "Os bebés" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! A pensão de reforma recebe-se depois de muitos anos de trabalho.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Uma família pode ter vários rendimentos ao mesmo tempo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Por exemplo, dois salários e o abono de família.",
      },
    ],
  },
  moduloHtml,
);
