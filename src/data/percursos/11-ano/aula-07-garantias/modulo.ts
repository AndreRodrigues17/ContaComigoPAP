import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 11.º ano — "Garantias". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "garantias",
    title: "Garantias",
    description: "Fiador, hipoteca e aval.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-fiador-hipoteca-aval",
        type: "classify",
        title: "Que garantia é esta?",
        instructions: "Lê cada situação e diz de que garantia se trata.",
        config: {
          categories: [
            { id: "fiador", label: "Fiador" },
            { id: "hipoteca", label: "Hipoteca" },
            { id: "aval", label: "Aval" },
          ],
          items: [
            { id: "item-casa", label: "A casa fica registada como garantia do crédito", correctCategoryId: "hipoteca" },
            { id: "item-tia", label: "A tia assina o contrato de arrendamento e paga se o sobrinho falhar", correctCategoryId: "fiador" },
            { id: "item-livranca", label: "O sócio assina uma livrança da empresa", correctCategoryId: "aval" },
            { id: "item-vender", label: "O banco pode pedir a venda do imóvel", correctCategoryId: "hipoteca" },
            { id: "item-excussao", label: "Pode ter o direito de exigir que vão primeiro aos bens do devedor", correctCategoryId: "fiador" },
          ],
        },
      },
      {
        id: "atividade-quanto-falta-pagar",
        type: "match-pairs",
        title: "Quem fica a dever quanto?",
        instructions: "Calcula quanto falta pagar em cada caso e liga-o ao valor.",
        config: {
          pairs: [
            { id: "par-casa", term: "Dívida de 90 000 €, casa vendida por 82 000 €", definition: "8000 € ainda em dívida" },
            { id: "par-sobra", term: "Dívida de 60 000 €, casa vendida por 75 000 €", definition: "15 000 € sobram para o dono" },
            { id: "par-fiador", term: "Crédito de 10 000 €, o devedor pagou 35% do capital", definition: "6500 € que podem pedir ao fiador" },
            { id: "par-zero", term: "Crédito de 5000 €, todo pago a tempo", definition: "0 €: a garantia acaba" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "O que quer dizer renunciar ao benefício da excussão prévia?",
        options: [
          { id: "opt-a", label: "Que o banco pode cobrar logo ao fiador, sem ir primeiro aos bens do devedor" },
          { id: "opt-b", label: "Que o fiador deixa de ter responsabilidade" },
          { id: "opt-c", label: "Que o crédito não paga juros" },
        ],
        correctOptionId: "opt-a",
        explanation: "É a proteção mais importante do fiador, e muitos contratos pedem que abdique dela.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "Um amigo pede-te para seres fiador de 12 000 €. Qual é a melhor pergunta a fazeres a ti próprio?",
        options: [
          { id: "opt-a", label: "Ele vai ficar chateado se eu disser que não?" },
          { id: "opt-b", label: "Se ele falhar, consigo pagar eu?" },
          { id: "opt-c", label: "O banco dá-me algum prémio?" },
        ],
        correctOptionId: "opt-b",
        explanation: "É isso que prometes ao assinar. Se a resposta for não, há outras maneiras de ajudar.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Se o banco vender a casa, a dívida fica sempre paga.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Se a venda render menos do que a dívida, pode faltar pagar o resto.",
      },
    ],
  },
  moduloHtml,
);
