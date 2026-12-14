import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 5.º ano — "Os meus direitos ao comprar". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "os-meus-direitos-ao-comprar",
    title: "Os meus direitos ao comprar",
    description: "Trocas, garantia e Livro de Reclamações.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-direito-ou-depende",
        type: "classify",
        title: "É um direito?",
        instructions: "Diz se cada situação é um direito garantido por lei ou se depende da política da loja.",
        config: {
          categories: [
            { id: "direito", label: "Direito garantido" },
            { id: "depende", label: "Depende da loja" },
          ],
          items: [
            { id: "item-avariado", label: "Reparar um brinquedo novo que veio avariado", correctCategoryId: "direito" },
            { id: "item-nao-gostei", label: "Trocar numa loja física uma camisola de que não gostaste", correctCategoryId: "depende" },
            { id: "item-livro", label: "Pedir o Livro de Reclamações", correctCategoryId: "direito" },
            { id: "item-online", label: "Devolver uma compra online nos primeiros 14 dias", correctCategoryId: "direito" },
            { id: "item-tamanho", label: "Trocar numa loja física uns ténis por outro tamanho", correctCategoryId: "depende" },
            { id: "item-garantia", label: "Reparar um relógio que avariou sozinho ao fim de um ano", correctCategoryId: "direito" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Qual é a garantia dos produtos novos em Portugal?",
        options: [
          { id: "opt-a", label: "1 mês" },
          { id: "opt-b", label: "1 ano" },
          { id: "opt-c", label: "3 anos" },
        ],
        correctOptionId: "opt-c",
        explanation: "Certo! Os produtos novos têm 3 anos de garantia contra defeitos.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Uma loja não resolve um problema com um produto. O que se pode pedir?",
        options: [
          { id: "opt-a", label: "O Livro de Reclamações" },
          { id: "opt-b", label: "Um desconto no próximo ano" },
          { id: "opt-c", label: "Nada, não há solução" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Todas as lojas são obrigadas a tê-lo.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Numa loja física, a lei obriga sempre a trocar um produto de que simplesmente não gostaste.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Isso depende da política da loja. Pergunta antes de comprar.",
      },
    ],
  },
  moduloHtml,
);
