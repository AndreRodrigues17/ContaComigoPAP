import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 5.º ano — "O que faz um banco". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "o-que-faz-um-banco",
    title: "O que faz um banco",
    description: "Guarda depósitos e empresta dinheiro.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-do-banco",
        type: "match-pairs",
        title: "As palavras do banco",
        instructions: "Liga cada palavra ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-banco", term: "Banco", definition: "Empresa que guarda dinheiro e faz empréstimos" },
            { id: "par-deposito", term: "Depósito", definition: "Dinheiro que se põe no banco" },
            { id: "par-emprestimo", term: "Empréstimo", definition: "Dinheiro que o banco dá e que tem de ser devolvido" },
            { id: "par-juro", term: "Juro", definition: "O valor a mais pago por usar dinheiro emprestado" },
            { id: "par-banco-portugal", term: "Banco de Portugal", definition: "Vigia se os bancos cumprem as regras" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Quais são as duas tarefas principais de um banco?",
        options: [
          { id: "opt-a", label: "Guardar depósitos e fazer empréstimos" },
          { id: "opt-b", label: "Fabricar moedas e vender comida" },
          { id: "opt-c", label: "Cobrar impostos e construir estradas" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O banco guarda o dinheiro de uns e empresta-o a outros.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Como é que um banco ganha dinheiro com os empréstimos?",
        options: [
          { id: "opt-a", label: "Cobrando juros a quem pede emprestado" },
          { id: "opt-b", label: "Ficando com os depósitos das pessoas" },
          { id: "opt-c", label: "Imprimindo notas" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Quem pede emprestado devolve o dinheiro e paga juros.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Quando depositas dinheiro no banco, ele deixa de ser teu.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! O depósito continua a ser teu e podes levantá-lo quando quiseres.",
      },
    ],
  },
  moduloHtml,
);
