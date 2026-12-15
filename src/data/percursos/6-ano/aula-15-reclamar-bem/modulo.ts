import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 6.º ano — "Reclamar bem". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "reclamar-bem",
    title: "Reclamar bem",
    description: "Como escrever uma reclamação.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-partes-da-reclamacao",
        type: "match-pairs",
        title: "As partes de uma reclamação",
        instructions: "Liga cada parte da reclamação à frase certa.",
        config: {
          pairs: [
            { id: "par-compra", term: "O que comprei e quando", definition: "\"No dia 3 de março comprei uma coluna por 25 €.\"" },
            { id: "par-problema", term: "O que aconteceu", definition: "\"Uma semana depois, deixou de ligar.\"" },
            { id: "par-tentativa", term: "O que já tentei", definition: "\"Fui à loja e recusaram a reparação.\"" },
            { id: "par-pedido", term: "O que peço", definition: "\"Peço a reparação ou a troca.\"" },
            { id: "par-prova", term: "A prova", definition: "\"Junto uma cópia do talão.\"" },
          ],
        },
      },
      {
        id: "atividade-ajuda-ou-atrapalha",
        type: "classify",
        title: "Ajuda ou atrapalha?",
        instructions: "Diz se cada coisa ajuda a resolver a reclamação ou se atrapalha.",
        config: {
          categories: [
            { id: "ajuda", label: "Ajuda" },
            { id: "atrapalha", label: "Atrapalha" },
          ],
          items: [
            { id: "item-foto", label: "Juntar uma fotografia do defeito", correctCategoryId: "ajuda" },
            { id: "item-insultos", label: "Insultar o funcionário", correctCategoryId: "atrapalha" },
            { id: "item-datas", label: "Escrever as datas certas", correctCategoryId: "ajuda" },
            { id: "item-exagerar", label: "Exagerar o que aconteceu", correctCategoryId: "atrapalha" },
            { id: "item-copia", label: "Guardar uma cópia da reclamação", correctCategoryId: "ajuda" },
            { id: "item-sem-pedido", label: "Não dizer que solução se quer", correctCategoryId: "atrapalha" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Qual é o primeiro passo quando um produto tem um problema?",
        options: [
          { id: "opt-a", label: "Falar com a loja com calma" },
          { id: "opt-b", label: "Deitar o produto fora" },
          { id: "opt-c", label: "Escrever insultos na internet" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muitas vezes o problema fica logo resolvido.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "Qual destas frases é melhor para uma reclamação?",
        options: [
          { id: "opt-a", label: "\"São todos uns aldrabões!\"" },
          { id: "opt-b", label: "\"Isto nunca funciona!\"" },
          { id: "opt-c", label: "\"Comprei o relógio a 5 de maio e parou a 12 de maio.\"" },
        ],
        correctOptionId: "opt-c",
        explanation: "Tem factos e datas, sem insultos.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Uma boa reclamação diz que solução se pretende.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Assim a loja sabe o que tem de fazer para resolver.",
      },
    ],
  },
  moduloHtml,
);
