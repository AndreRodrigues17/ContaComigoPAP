import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 4.º ano — "Quem paga a escola e o hospital?". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "quem-paga-a-escola-e-o-hospital",
    title: "Quem paga a escola e o hospital?",
    description: "Serviços públicos e a ideia de imposto.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-publico-ou-familia",
        type: "classify",
        title: "Quem paga?",
        instructions: "Diz se cada coisa é paga por todos, com os impostos, ou pela própria família.",
        config: {
          categories: [
            { id: "impostos", label: "Todos, com os impostos" },
            { id: "familia", label: "A família" },
          ],
          items: [
            { id: "item-escola-publica", label: "Os professores da escola pública", correctCategoryId: "impostos" },
            { id: "item-bicicleta", label: "A bicicleta do Pedro", correctCategoryId: "familia" },
            { id: "item-estrada", label: "A estrada até à escola", correctCategoryId: "impostos" },
            { id: "item-candeeiros", label: "Os candeeiros da rua", correctCategoryId: "impostos" },
            { id: "item-jantar", label: "O jantar em casa", correctCategoryId: "familia" },
            { id: "item-bombeiros", label: "O carro dos bombeiros", correctCategoryId: "impostos" },
            { id: "item-sapatilhas", label: "As sapatilhas novas", correctCategoryId: "familia" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Com que dinheiro se pagam as escolas e os hospitais públicos?",
        options: [
          { id: "opt-a", label: "Com o dinheiro dos impostos" },
          { id: "opt-b", label: "Com dinheiro que aparece sozinho" },
          { id: "opt-c", label: "Com as mesadas das crianças" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Os impostos que todos pagam servem para os serviços públicos.",
      },
      {
        id: "pergunta-13-2",
        type: "true-false",
        prompt: "Quando compras um gelado, também pagas um imposto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! O IVA já está incluído no preço do que compramos.",
      },
      {
        id: "pergunta-13-3",
        type: "multiple-choice",
        prompt: "Porque é que não se deve estragar um banco do jardim?",
        options: [
          { id: "opt-a", label: "Porque foi pago por todos e serve a todos" },
          { id: "opt-b", label: "Porque não tem importância nenhuma" },
          { id: "opt-c", label: "Porque é de uma só pessoa" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! O que é público foi pago com o dinheiro de todos.",
      },
    ],
  },
  moduloHtml,
);
