import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 12.º ano — "Impostos sobre a poupança". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "impostos-sobre-a-poupanca",
    title: "Impostos sobre a poupança",
    description: "28% sobre juros e mais-valias.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-quanto-vai-para-o-estado",
        type: "match-pairs",
        title: "Quanto se paga de imposto?",
        instructions: "Usa a taxa de 28% sobre o ganho, sem englobamento. Liga cada caso ao imposto.",
        config: {
          pairs: [
            { id: "par-juros", term: "Depósito que rendeu 250 € de juros", definition: "70 €" },
            { id: "par-acoes", term: "Ações compradas por 2000 € e vendidas por 2500 €, ao fim de 1 ano", definition: "140 €" },
            { id: "par-saldo", term: "No mesmo ano, ganho de 400 € e perda de 100 €", definition: "84 €" },
            { id: "par-nao-vendeu", term: "Fundo que valorizou 600 €, mas não foi vendido", definition: "0 €, por agora" },
          ],
        },
      },
      {
        id: "atividade-quem-trata-do-imposto",
        type: "classify",
        title: "Descontado ou a declarar?",
        instructions: "Diz se o imposto já vem descontado ou se és tu que tens de declarar o ganho.",
        config: {
          categories: [
            { id: "descontado", label: "Já vem descontado" },
            { id: "declarar", label: "Tenho de declarar" },
          ],
          items: [
            { id: "item-deposito", label: "Juros de um depósito num banco português", correctCategoryId: "descontado" },
            { id: "item-acoes", label: "Lucro da venda de ações", correctCategoryId: "declarar" },
            { id: "item-aforro", label: "Juros de Certificados de Aforro", correctCategoryId: "descontado" },
            { id: "item-etf", label: "Lucro da venda de um fundo negociado em bolsa", correctCategoryId: "declarar" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Compraste ações por 1500 € e vendeste-as por 1900 €. Sobre que valor pagas imposto?",
        options: [
          { id: "opt-a", label: "1900 €" },
          { id: "opt-b", label: "400 €" },
          { id: "opt-c", label: "1500 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Só o ganho paga, e ainda podes descontar as comissões.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "A quem costuma compensar o englobamento?",
        options: [
          { id: "opt-a", label: "A quem tem um coletável baixo e uma taxa abaixo de 28%" },
          { id: "opt-b", label: "A quem está no escalão mais alto" },
          { id: "opt-c", label: "A ninguém" },
        ],
        correctOptionId: "opt-a",
        explanation: "O ganho passa a pagar a taxa do escalão. Simula sempre antes de escolheres.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "Se as tuas ações subirem e não as venderes, tens de pagar mais-valias nesse ano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O imposto só chega quando vendes com lucro.",
      },
    ],
  },
  moduloHtml,
);
