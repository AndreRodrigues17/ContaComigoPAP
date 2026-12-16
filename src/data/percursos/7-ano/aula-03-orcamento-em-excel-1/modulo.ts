import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 7.º ano — "Orçamento em Excel (1)". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "orcamento-em-excel-1",
    title: "Orçamento em Excel (1)",
    description: "Montar a tabela e somar.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-do-excel",
        type: "match-pairs",
        title: "As palavras do Excel",
        instructions: "Liga cada palavra ou símbolo ao que quer dizer.",
        config: {
          pairs: [
            { id: "par-coluna", term: "Coluna", definition: "Tem uma letra: A, B, C…" },
            { id: "par-linha", term: "Linha", definition: "Tem um número: 1, 2, 3…" },
            { id: "par-celula", term: "B2", definition: "A célula da coluna B, linha 2" },
            { id: "par-igual", term: "=", definition: "O sinal com que começa uma fórmula" },
            { id: "par-intervalo", term: "B7:B9", definition: "Todas as células de B7 até B9" },
          ],
        },
      },
      {
        id: "atividade-certo-ou-erro-no-excel",
        type: "classify",
        title: "Funciona ou dá erro?",
        instructions: "Queres que o Excel some os valores. Diz se cada coisa está bem feita ou se a conta vai falhar.",
        config: {
          categories: [
            { id: "funciona", label: "Está bem" },
            { id: "falha", label: "A conta falha" },
          ],
          items: [
            { id: "item-soma", label: "Escrever =SOMA(B7:B9)", correctCategoryId: "funciona" },
            { id: "item-sem-igual", label: "Escrever SOMA(B7:B9), sem o sinal de igual", correctCategoryId: "falha" },
            { id: "item-numero", label: "Escrever 12 na célula dos lanches", correctCategoryId: "funciona" },
            { id: "item-texto", label: "Escrever \"7 euros\" na célula do cinema", correctCategoryId: "falha" },
            { id: "item-formato", label: "Escrever 10 e mudar o formato para Moeda", correctCategoryId: "funciona" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "B2 tem 30 e B3 tem 10. O que aparece na célula com =SOMA(B2:B3)?",
        options: [
          { id: "opt-a", label: "20" },
          { id: "opt-b", label: "40" },
          { id: "opt-c", label: "3010" },
        ],
        correctOptionId: "opt-b",
        explanation: "30 + 10 = 40.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Que fórmula soma as despesas que estão nas células B7, B8 e B9?",
        options: [
          { id: "opt-a", label: "=SOMA(B7:B9)" },
          { id: "opt-b", label: "SOMA B7 B9" },
          { id: "opt-c", label: "=SOMA(A7:A9)" },
        ],
        correctOptionId: "opt-a",
        explanation: "Começa com igual e vai de B7 até B9. Na coluna A estão só os nomes.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Se mudares um valor da tabela, o total com fórmula atualiza-se sozinho.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Essa é a grande vantagem de usar fórmulas.",
      },
    ],
  },
  moduloHtml,
);
