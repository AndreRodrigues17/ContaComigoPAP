import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 1 do 1.º Ciclo — "O que é o dinheiro?".
 * O texto (introdução, explicação, exemplos, resumo, conclusão) está em
 * `modulo.html`, ao lado deste ficheiro. Aqui ficam só as atividades e
 * perguntas, que precisam de lógica de validação.
 */
export const modulo1: Module = buildModule(
  {
    id: "o-que-e-o-dinheiro",
    title: "O que é o dinheiro?",
    description: "Descobre para que serve o dinheiro e de onde é que ele vem.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-usei-dinheiro",
        type: "classify",
        title: "Usei dinheiro ou não usei dinheiro?",
        instructions: "Lê cada situação e escolhe a categoria certa para cada uma.",
        config: {
          categories: [
            { id: "usei", label: "Usei dinheiro" },
            { id: "nao-usei", label: "Não usei dinheiro" },
          ],
          items: [
            { id: "item-comprar-pao", label: "Comprei um pão na padaria", correctCategoryId: "usei" },
            { id: "item-desenhar", label: "Fiz um desenho para a avó", correctCategoryId: "nao-usei" },
            { id: "item-bilhete-cinema", label: "Paguei o bilhete do cinema", correctCategoryId: "usei" },
            {
              id: "item-ajudar-irmao",
              label: "Ajudei o meu irmão a arrumar os brinquedos",
              correctCategoryId: "nao-usei",
            },
            { id: "item-comprar-gelado", label: "Comprei um gelado na praia", correctCategoryId: "usei" },
            { id: "item-ler-livro", label: "Li um livro da biblioteca da escola", correctCategoryId: "nao-usei" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Para que serve principalmente o dinheiro?",
        options: [
          { id: "opt-a", label: "Para trocar por coisas de que precisamos" },
          { id: "opt-b", label: "Para brincar" },
          { id: "opt-c", label: "Para guardar na gaveta e nunca usar" },
        ],
        correctOptionId: "opt-a",
        explanation:
          "Certo! O dinheiro serve para trocarmos por coisas de que precisamos ou gostamos, como comida ou roupa.",
      },
      {
        id: "pergunta-1-2",
        type: "true-false",
        prompt: "Antigamente, as pessoas trocavam objetos diretamente, sem usar dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Isso chama-se troca direta. Trocavam-se objetos, como ovos por pão, sem dinheiro nenhum.",
      },
      {
        id: "pergunta-1-3",
        type: "multiple-choice",
        prompt: "De onde vem o dinheiro que os pais gastam em casa?",
        options: [
          { id: "opt-a", label: "Aparece sozinho na carteira" },
          { id: "opt-b", label: "Do trabalho dos pais" },
          { id: "opt-c", label: "Só existe nos bancos" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! As pessoas ganham dinheiro a trabalhar, por isso é importante valorizá-lo.",
      },
      {
        id: "pergunta-1-4",
        type: "true-false",
        prompt: "O dinheiro é infinito: nunca se acaba.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation:
          "Boa! O dinheiro não é infinito. Cada pessoa tem uma quantidade limitada, por isso é preciso pensar bem antes de o gastar.",
      },
    ],
  },
  moduloHtml,
);
