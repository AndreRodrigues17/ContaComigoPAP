import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 10.º ano — "Cheques". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "cheques",
    title: "Cheques",
    description: "Cheque cruzado, endosso e cheque sem cobertura.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-do-cheque",
        type: "match-pairs",
        title: "As palavras do cheque",
        instructions: "Liga cada expressão ao que quer dizer.",
        config: {
          pairs: [
            { id: "par-cruzado", term: "Cruzado", definition: "Tem duas linhas e, em regra, só se deposita em conta" },
            { id: "par-endosso", term: "Endosso", definition: "Passar o cheque a outra pessoa, com assinatura nas costas" },
            { id: "par-nao-ordem", term: "Não à ordem", definition: "Só a pessoa indicada o pode receber" },
            { id: "par-cobertura", term: "Sem cobertura", definition: "Não há dinheiro na conta para o pagar" },
            { id: "par-extenso", term: "Por extenso", definition: "O valor escrito por palavras" },
          ],
        },
      },
      {
        id: "atividade-seguro-ou-arriscado",
        type: "classify",
        title: "Seguro ou arriscado?",
        instructions: "Avalia o que cada pessoa fez com um cheque.",
        config: {
          categories: [
            { id: "seguro", label: "Seguro" },
            { id: "arriscado", label: "Arriscado" },
          ],
          items: [
            { id: "item-esperar", label: "Esperar que o dinheiro fique disponível antes de entregar a mota", correctCategoryId: "seguro" },
            { id: "item-branco", label: "Assinar um cheque e deixar o valor em branco", correctCategoryId: "arriscado" },
            { id: "item-cruzar", label: "Cruzar o cheque e escrever \"não à ordem\"", correctCategoryId: "seguro" },
            { id: "item-diferenca", label: "Aceitar um cheque maior do que o preço e devolver a diferença", correctCategoryId: "arriscado" },
            { id: "item-gaveta", label: "Guardar o cheque na gaveta durante dois meses", correctCategoryId: "arriscado" },
            { id: "item-transferencia", label: "Pedir antes uma transferência imediata", correctCategoryId: "seguro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Recebes um cheque cruzado. Como recebes o dinheiro?",
        options: [
          { id: "opt-a", label: "Levantas em qualquer caixa Multibanco" },
          { id: "opt-b", label: "Depositas o cheque na tua conta" },
          { id: "opt-c", label: "Trocas por notas numa loja" },
        ],
        correctOptionId: "opt-b",
        explanation: "As duas linhas servem para o dinheiro passar por uma conta e ficar registado.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Um comprador manda-te um cheque de 600 € por uma coisa de 250 € e pede a diferença. O que fazes?",
        options: [
          { id: "opt-a", label: "Recusas: é uma burla conhecida" },
          { id: "opt-b", label: "Envias os 350 € logo" },
          { id: "opt-c", label: "Envias só metade da diferença" },
        ],
        correctOptionId: "opt-a",
        explanation: "O cheque acaba por ser devolvido, e o dinheiro que enviaste já não volta.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Ter um cheque na mão é o mesmo que ter o dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Se não houver saldo na conta de quem o passou, o banco pode devolvê-lo.",
      },
    ],
  },
  moduloHtml,
);
