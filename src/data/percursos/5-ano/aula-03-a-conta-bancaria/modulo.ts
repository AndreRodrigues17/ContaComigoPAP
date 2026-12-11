import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 5.º ano — "A conta bancária". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "a-conta-bancaria",
    title: "A conta bancária",
    description: "Depositar, levantar e ver o saldo.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-operacao-da-conta",
        type: "classify",
        title: "Que operação é?",
        instructions: "Lê cada situação e diz se é um depósito, um levantamento ou uma transferência.",
        config: {
          categories: [
            { id: "deposito", label: "Depósito" },
            { id: "levantamento", label: "Levantamento" },
            { id: "transferencia", label: "Transferência" },
          ],
          items: [
            { id: "item-mealheiro", label: "Levar o dinheiro do mealheiro ao banco e pô-lo na conta", correctCategoryId: "deposito" },
            { id: "item-multibanco", label: "Tirar 20 € no multibanco", correctCategoryId: "levantamento" },
            { id: "item-avo", label: "O avô envia 15 € da conta dele para a tua", correctCategoryId: "transferencia" },
            { id: "item-balcao", label: "Entregar 30 € em notas ao balcão do banco para a tua conta", correctCategoryId: "deposito" },
            { id: "item-notas", label: "Ir ao banco buscar notas da tua conta para uma visita de estudo", correctCategoryId: "levantamento" },
            { id: "item-iban", label: "Enviar dinheiro para o IBAN do clube de futebol", correctCategoryId: "transferencia" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Para que serve o IBAN?",
        options: [
          { id: "opt-a", label: "Para identificar a conta, por exemplo para receber transferências" },
          { id: "opt-b", label: "É o código secreto do cartão" },
          { id: "opt-c", label: "É o nome do banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O IBAN é o número da conta. Ao contrário do código do cartão, não é secreto.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Tens 40 € na conta e o avô transfere-te 20 €. Qual é o saldo?",
        options: [
          { id: "opt-a", label: "20 €" },
          { id: "opt-b", label: "40 €" },
          { id: "opt-c", label: "60 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "Muito bem! 40 € mais 20 € dá 60 €.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "O extrato mostra os movimentos da conta e o saldo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! No extrato vês o que entrou, o que saiu e quanto sobra.",
      },
    ],
  },
  moduloHtml,
);
