import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 6.º ano — "A regra das 48 horas". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "a-regra-das-48-horas",
    title: "A regra das 48 horas",
    description: "Esperar dois dias antes de comprar.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-impulso-ou-pensada",
        type: "classify",
        title: "Impulso ou compra pensada?",
        instructions: "Lê cada situação e diz se foi uma compra por impulso ou uma compra pensada.",
        config: {
          categories: [
            { id: "impulso", label: "Por impulso" },
            { id: "pensada", label: "Pensada" },
          ],
          items: [
            { id: "item-anuncio", label: "Comprou um jogo logo depois de ver o anúncio", correctCategoryId: "impulso" },
            { id: "item-esperou", label: "Esperou dois dias e ainda queria os ténis", correctCategoryId: "pensada" },
            { id: "item-caixa", label: "Pegou num chocolate na fila da caixa", correctCategoryId: "impulso" },
            { id: "item-comparou", label: "Comparou três lojas antes de comprar a mochila", correctCategoryId: "pensada" },
            { id: "item-so-hoje", label: "Comprou porque o site dizia \"só hoje!\"", correctCategoryId: "impulso" },
            { id: "item-orcamento", label: "Viu se cabia no orçamento antes de comprar o livro", correctCategoryId: "pensada" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "O que diz a regra das 48 horas?",
        options: [
          { id: "opt-a", label: "Esperar dois dias antes de uma compra não planeada" },
          { id: "opt-b", label: "Comprar tudo em menos de 48 horas" },
          { id: "opt-c", label: "Só fazer compras ao fim de semana" },
        ],
        correctOptionId: "opt-a",
        explanation: "Se ainda quiseres depois de dois dias, é mais provável que valha a pena.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Porque é que as lojas usam frases como \"só hoje!\"?",
        options: [
          { id: "opt-a", label: "Para te apressar e não pensares muito" },
          { id: "opt-b", label: "Porque são sempre verdade" },
          { id: "opt-c", label: "Para te ajudar a poupar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Quanto menos tempo pensas, mais fácil é comprares por impulso.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "A regra das 48 horas deve ser usada para comprar o pão do dia a dia.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Serve para compras não necessárias, não para o essencial.",
      },
    ],
  },
  moduloHtml,
);
