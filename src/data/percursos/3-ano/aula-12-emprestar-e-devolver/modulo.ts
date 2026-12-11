import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 3.º ano — "Emprestar e devolver". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "emprestar-e-devolver",
    title: "Emprestar e devolver",
    description: "Um empréstimo é uma promessa.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-emprestimo",
        type: "match-pairs",
        title: "As palavras do empréstimo",
        instructions: "Liga cada palavra ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-emprestar", term: "Emprestar", definition: "Dar uma coisa por algum tempo, para depois voltar" },
            { id: "par-pedir", term: "Pedir emprestado", definition: "Receber uma coisa que não é nossa" },
            { id: "par-devolver", term: "Devolver", definition: "Entregar a coisa de volta a quem a emprestou" },
            { id: "par-divida", term: "Dívida", definition: "O que ainda temos de devolver" },
            { id: "par-promessa", term: "Promessa", definition: "Compromisso de fazer o que combinámos" },
          ],
        },
      },
      {
        id: "atividade-boa-ou-ma-atitude",
        type: "classify",
        title: "Boa ou má atitude?",
        instructions: "Lê cada situação e diz se é uma boa ou uma má atitude com coisas emprestadas.",
        config: {
          categories: [
            { id: "boa", label: "Boa atitude" },
            { id: "ma", label: "Má atitude" },
          ],
          items: [
            { id: "item-devolver-tempo", label: "Devolver o livro no dia combinado", correctCategoryId: "boa" },
            { id: "item-esquecer", label: "Esquecer-me de devolver o dinheiro", correctCategoryId: "ma" },
            { id: "item-cuidar", label: "Tratar bem o jogo que me emprestaram", correctCategoryId: "boa" },
            { id: "item-riscar", label: "Riscar o caderno de um colega", correctCategoryId: "ma" },
            { id: "item-pensar", label: "Pensar se consigo devolver antes de pedir", correctCategoryId: "boa" },
            { id: "item-emprestar-outro", label: "Emprestar a outra pessoa algo que não é meu", correctCategoryId: "ma" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Pediste 2 € emprestados a uma amiga e já lhe devolveste 1 €. Quanto ainda deves?",
        options: [
          { id: "opt-a", label: "Nada" },
          { id: "opt-b", label: "1 €" },
          { id: "opt-c", label: "3 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 2 € menos 1 € dá 1 €. Essa é a tua dívida.",
      },
      {
        id: "pergunta-12-2",
        type: "true-false",
        prompt: "Quando pedimos uma coisa emprestada, fica a ser nossa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Uma coisa emprestada continua a ser de quem a emprestou e tem de voltar para essa pessoa.",
      },
      {
        id: "pergunta-12-3",
        type: "multiple-choice",
        prompt: "O que deves pensar antes de pedir dinheiro emprestado?",
        options: [
          { id: "opt-a", label: "Se consigo devolver e quando" },
          { id: "opt-b", label: "Se a outra pessoa se vai esquecer" },
          { id: "opt-c", label: "Nada, pede-se e pronto" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Só se deve pedir emprestado quando sabemos que conseguimos devolver.",
      },
    ],
  },
  moduloHtml,
);
