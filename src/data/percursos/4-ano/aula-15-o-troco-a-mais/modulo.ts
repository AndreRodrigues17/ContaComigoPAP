import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 4.º ano — "O troco a mais". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "o-troco-a-mais",
    title: "O troco a mais",
    description: "Honestidade com o dinheiro.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-honesto-ou-nao",
        type: "classify",
        title: "É honesto?",
        instructions: "Lê cada situação e diz se a criança agiu de forma honesta ou não.",
        config: {
          categories: [
            { id: "honesto", label: "Honesto" },
            { id: "nao-honesto", label: "Não honesto" },
          ],
          items: [
            { id: "item-devolve-troco", label: "Recebeu troco a mais e devolveu-o", correctCategoryId: "honesto" },
            { id: "item-fica-carteira", label: "Encontrou uma carteira e ficou com o dinheiro", correctCategoryId: "nao-honesto" },
            { id: "item-entrega-professora", label: "Encontrou 5 € no recreio e entregou à professora", correctCategoryId: "honesto" },
            { id: "item-cala-troco", label: "Viu que o troco estava errado a seu favor e não disse nada", correctCategoryId: "nao-honesto" },
            { id: "item-devolve-emprestado", label: "Devolveu o euro que o amigo lhe emprestou", correctCategoryId: "honesto" },
            { id: "item-esquece-divida", label: "Fingiu que se esqueceu do dinheiro que pediu emprestado", correctCategoryId: "nao-honesto" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Pagas 1 € por um pão de 60 cêntimos. Quanto troco deves receber?",
        options: [
          { id: "opt-a", label: "40 cêntimos" },
          { id: "opt-b", label: "60 cêntimos" },
          { id: "opt-c", label: "1,40 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "1 € menos 60 cêntimos dá 40 cêntimos. Se receberes mais, deves avisar.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "Encontras uma carteira no chão da escola. O que fazes?",
        options: [
          { id: "opt-a", label: "Fico com ela" },
          { id: "opt-b", label: "Entrego a um professor ou funcionário" },
          { id: "opt-c", label: "Deixo-a no chão" },
        ],
        correctOptionId: "opt-b",
        explanation: "Se a entregares, a carteira pode voltar ao dono.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Se ninguém vir, não faz mal ficar com troco a mais.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O dinheiro não é teu, e quem se enganou pode ter de o pagar.",
      },
    ],
  },
  moduloHtml,
);
