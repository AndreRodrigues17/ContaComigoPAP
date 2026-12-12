import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 11.º ano — "Descontos para a Segurança Social". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "descontos-para-a-seguranca-social",
    title: "Descontos para a Segurança Social",
    description: "11% do trabalhador e 23,75% da empresa.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-os-dois-descontos",
        type: "match-pairs",
        title: "Um salário de 1600 €",
        instructions: "O Dinis ganha 1600 € brutos. Faz as contas e liga cada parte ao valor.",
        config: {
          pairs: [
            { id: "par-trabalhador", term: "Desconto do trabalhador (11%)", definition: "176 €" },
            { id: "par-empresa", term: "Parte da empresa (23,75%)", definition: "380 €" },
            { id: "par-total", term: "Total entregue à Segurança Social", definition: "556 €" },
            { id: "par-custo", term: "Quanto custa o Dinis à empresa", definition: "1980 €" },
          ],
        },
      },
      {
        id: "atividade-quem-paga",
        type: "classify",
        title: "Quem paga esta parte?",
        instructions: "Diz se cada frase fala do desconto do trabalhador ou da parte da empresa.",
        config: {
          categories: [
            { id: "trabalhador", label: "Trabalhador" },
            { id: "empresa", label: "Empresa" },
          ],
          items: [
            { id: "item-recibo", label: "Sai do salário bruto e vê-se sempre no recibo", correctCategoryId: "trabalhador" },
            { id: "item-tsu", label: "Costuma chamar-se TSU", correctCategoryId: "empresa" },
            { id: "item-11", label: "São 11% do bruto", correctCategoryId: "trabalhador" },
            { id: "item-cima", label: "Paga-se por cima do salário bruto", correctCategoryId: "empresa" },
            { id: "item-liquido", label: "Faz com que o líquido seja mais baixo do que o bruto", correctCategoryId: "trabalhador" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Um salário é de 1000 € brutos. Quanto custa à empresa, contando com a Segurança Social?",
        options: [
          { id: "opt-a", label: "890 €" },
          { id: "opt-b", label: "1110 €" },
          { id: "opt-c", label: "1237,50 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "1000 € mais 23,75%, que são 237,50 €.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "Porque é mau receber uma parte do salário \"por fora\"?",
        options: [
          { id: "opt-a", label: "Porque os subsídios e a pensão só contam com o salário declarado" },
          { id: "opt-b", label: "Porque o dinheiro vivo vale menos" },
          { id: "opt-c", label: "Porque passas a descontar mais de 11%" },
        ],
        correctOptionId: "opt-a",
        explanation: "O que não é declarado não existe quando ficas doente, desempregado ou te reformas.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Os teus descontos ficam guardados numa conta só tua até à reforma.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Pagam os apoios de hoje. O que fica em teu nome é o registo.",
      },
    ],
  },
  moduloHtml,
);
