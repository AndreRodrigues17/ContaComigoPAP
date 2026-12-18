import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 9.º ano — "Risco, rendibilidade e liquidez". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "risco-rendibilidade-e-liquidez",
    title: "Risco, rendibilidade e liquidez",
    description: "O triângulo de qualquer aplicação.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-calcular-rendibilidade",
        type: "match-pairs",
        title: "Qual é a rendibilidade?",
        instructions: "Divide o ganho pelo valor investido e liga cada caso à percentagem.",
        config: {
          pairs: [
            { id: "par-5", term: "Investiu 200 €, ganhou 10 €", definition: "5%" },
            { id: "par-3", term: "Investiu 1000 €, ganhou 30 €", definition: "3%" },
            { id: "par-8", term: "Investiu 250 €, ganhou 20 €", definition: "8%" },
            { id: "par-menos-10", term: "Investiu 500 €, perdeu 50 €", definition: "−10%" },
          ],
        },
      },
      {
        id: "atividade-do-que-abdicas",
        type: "classify",
        title: "O que é mais importante aqui?",
        instructions: "Lê cada objetivo e escolhe o que pesa mais na decisão.",
        config: {
          categories: [
            { id: "seguranca", label: "Pouco risco" },
            { id: "liquidez", label: "Liquidez" },
            { id: "rendibilidade", label: "Rendibilidade" },
          ],
          items: [
            { id: "item-carta", label: "Os 700 € da carta, para gastar numa data certa daqui a um ano", correctCategoryId: "seguranca" },
            { id: "item-emergencia", label: "O fundo de emergência, que pode ser preciso amanhã", correctCategoryId: "liquidez" },
            { id: "item-reforma", label: "Dinheiro para daqui a 40 anos, que não faz falta antes", correctCategoryId: "rendibilidade" },
            { id: "item-propinas", label: "As propinas de setembro, que não podem faltar", correctCategoryId: "seguranca" },
            { id: "item-contas", label: "O dinheiro para pagar as contas desta semana", correctCategoryId: "liquidez" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "Investiste 400 € e ficaste com 424 €. Qual foi a rendibilidade?",
        options: [
          { id: "opt-a", label: "4%" },
          { id: "opt-b", label: "6%" },
          { id: "opt-c", label: "24%" },
        ],
        correctOptionId: "opt-b",
        explanation: "O ganho foi 24 €, e 24 a dividir por 400 dá 0,06, ou seja, 6%.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Qual destes tem menos liquidez?",
        options: [
          { id: "opt-a", label: "Dinheiro na conta à ordem" },
          { id: "opt-b", label: "Moedas na carteira" },
          { id: "opt-c", label: "Um apartamento" },
        ],
        correctOptionId: "opt-c",
        explanation: "Vender uma casa pode demorar meses. O dinheiro da conta usa-se no momento.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Um investimento com muito ganho, sem risco e com o dinheiro sempre disponível é de desconfiar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Ninguém consegue oferecer o máximo das três coisas.",
      },
    ],
  },
  moduloHtml,
);
