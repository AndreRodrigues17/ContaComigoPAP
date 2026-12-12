import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 6.º ano — "Cartões para jovens". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "cartoes-para-jovens",
    title: "Cartões para jovens",
    description: "Cartão de débito, pré-pago e limites.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tipo-de-cartao",
        type: "classify",
        title: "Que cartão é?",
        instructions: "Lê cada frase e diz se descreve um cartão de débito, pré-pago ou de crédito.",
        config: {
          categories: [
            { id: "debito", label: "Débito" },
            { id: "pre-pago", label: "Pré-pago" },
            { id: "credito", label: "Crédito" },
          ],
          items: [
            { id: "item-sai-conta", label: "O dinheiro sai logo da conta bancária", correctCategoryId: "debito" },
            { id: "item-carregar", label: "Tem de ser carregado antes de usar", correctCategoryId: "pre-pago" },
            { id: "item-paga-depois", label: "O banco paga primeiro e cobra no mês seguinte", correctCategoryId: "credito" },
            { id: "item-so-carregado", label: "Só se gasta o valor que lá foi posto", correctCategoryId: "pre-pago" },
            { id: "item-juros-altos", label: "Se não se pagar a tempo, há juros altos", correctCategoryId: "credito" },
            { id: "item-saldo", label: "Só deixa gastar o saldo que há na conta", correctCategoryId: "debito" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Um cartão pré-pago tem 20 € carregados. Quanto podes gastar?",
        options: [
          { id: "opt-a", label: "Até 20 €" },
          { id: "opt-b", label: "O que quiseres" },
          { id: "opt-c", label: "Até 200 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "No pré-pago só se gasta o que foi carregado.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Para que serve um limite diário no cartão?",
        options: [
          { id: "opt-a", label: "Proteger o cartão e controlar os gastos" },
          { id: "opt-b", label: "Ganhar juros" },
          { id: "opt-c", label: "Pagar mais depressa" },
        ],
        correctOptionId: "opt-a",
        explanation: "Se o cartão se perder, ninguém consegue gastar mais do que o limite.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Os cartões de crédito são indicados para jovens da tua idade.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Os cartões de crédito são só para adultos, por causa dos juros e do risco de dívidas.",
      },
    ],
  },
  moduloHtml,
);
