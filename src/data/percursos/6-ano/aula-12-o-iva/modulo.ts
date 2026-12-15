import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 6.º ano — "O IVA". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "o-iva",
    title: "O IVA",
    description: "O imposto que vem no preço e para que serve.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-taxa-de-iva",
        type: "classify",
        title: "Que taxa de IVA?",
        instructions: "No continente português, diz que taxa de IVA paga cada compra.",
        config: {
          categories: [
            { id: "reduzida", label: "6% (reduzida)" },
            { id: "intermedia", label: "13% (intermédia)" },
            { id: "normal", label: "23% (normal)" },
          ],
          items: [
            { id: "item-pao", label: "Pão", correctCategoryId: "reduzida" },
            { id: "item-consola", label: "Jogo de consola", correctCategoryId: "normal" },
            { id: "item-livro", label: "Livro", correctCategoryId: "reduzida" },
            { id: "item-restaurante", label: "Refeição num restaurante", correctCategoryId: "intermedia" },
            { id: "item-tenis", label: "Ténis", correctCategoryId: "normal" },
            { id: "item-leite", label: "Leite", correctCategoryId: "reduzida" },
            { id: "item-telemovel", label: "Telemóvel", correctCategoryId: "normal" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Um produto custa 10 € sem IVA e paga 23%. Quanto custa com IVA?",
        options: [
          { id: "opt-a", label: "10,23 €" },
          { id: "opt-b", label: "12,30 €" },
          { id: "opt-c", label: "23 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "10 × 0,23 = 2,30 € de IVA, e 10 € + 2,30 € = 12,30 €.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Para onde vai o dinheiro do IVA?",
        options: [
          { id: "opt-a", label: "Para o Estado, que o usa em serviços públicos" },
          { id: "opt-b", label: "Para o dono da loja" },
          { id: "opt-c", label: "Para o banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "A loja cobra-o e entrega-o ao Estado.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Os bens essenciais, como o pão e o leite, pagam uma taxa de IVA mais baixa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Pagam a taxa reduzida, de 6%.",
      },
    ],
  },
  moduloHtml,
);
