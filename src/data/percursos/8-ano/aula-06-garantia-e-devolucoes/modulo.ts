import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 8.º ano — "Garantia e devoluções". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "garantia-e-devolucoes",
    title: "Garantia e devoluções",
    description: "Três anos de garantia e 14 dias para desistir.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-direito",
        type: "classify",
        title: "Garantia, desistência ou nada?",
        instructions: "Escolhe o direito que serve em cada caso.",
        config: {
          categories: [
            { id: "garantia", label: "Garantia" },
            { id: "desistir", label: "Desistir em 14 dias" },
            { id: "nenhum", label: "A lei não obriga" },
          ],
          items: [
            { id: "item-teclado", label: "Um teclado avaria sozinho ao fim de 1 ano", correctCategoryId: "garantia" },
            { id: "item-online", label: "Não gostaste da camisola comprada online há 5 dias", correctCategoryId: "desistir" },
            { id: "item-loja", label: "Não gostaste da camisola comprada no centro comercial", correctCategoryId: "nenhum" },
            { id: "item-agua", label: "O telemóvel caiu na piscina por descuido teu", correctCategoryId: "nenhum" },
            { id: "item-fecho", label: "O fecho da mochila nova partiu-se no primeiro uso normal", correctCategoryId: "garantia" },
            { id: "item-mudar-ideias", label: "Mudaste de ideias dois dias depois de receberes uma encomenda", correctCategoryId: "desistir" },
          ],
        },
      },
      {
        id: "atividade-prazos",
        type: "match-pairs",
        title: "Quanto tempo tens?",
        instructions: "Liga cada situação ao prazo certo.",
        config: {
          pairs: [
            { id: "par-novo", term: "Garantia de um produto novo", definition: "3 anos" },
            { id: "par-usado", term: "Mínimo para um usado vendido por uma loja", definition: "18 meses, se for combinado" },
            { id: "par-online", term: "Desistir de uma compra online", definition: "14 dias" },
            { id: "par-reparado", term: "Garantia extra depois de uma reparação", definition: "6 meses" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Um aspirador novo avaria ao fim de 2 anos e meio. A quem pedes a reparação?",
        options: [
          { id: "opt-a", label: "A ninguém, já passou o prazo" },
          { id: "opt-b", label: "À loja que o vendeu" },
          { id: "opt-c", label: "À ASAE" },
        ],
        correctOptionId: "opt-b",
        explanation: "Ainda está dentro dos 3 anos, e a loja que vendeu é responsável.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Compraste um jogo online por 30 € e desistes dentro do prazo. A devolução custa-te 3,50 €. Quanto gastaste ao todo?",
        options: [
          { id: "opt-a", label: "3,50 €" },
          { id: "opt-b", label: "26,50 €" },
          { id: "opt-c", label: "33,50 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "A loja devolve os 30 €. Só perdes os 3,50 € do envio.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "Se a marca só oferece 1 ano de garantia, a loja pode recusar a reparação no 2.º ano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A garantia da lei é de 3 anos, diga a marca o que disser.",
      },
    ],
  },
  moduloHtml,
);
