import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 8.º ano — "O que é um seguro". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "o-que-e-um-seguro",
    title: "O que é um seguro",
    description: "Prémio, apólice e risco.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-do-seguro",
        type: "match-pairs",
        title: "A linguagem dos seguros",
        instructions: "Liga cada palavra ao caso da família Seabra.",
        config: {
          pairs: [
            { id: "par-premio", term: "Prémio", definition: "Os 120 € que pagam por ano" },
            { id: "par-sinistro", term: "Sinistro", definition: "O cano que rebentou" },
            { id: "par-indemnizacao", term: "Indemnização", definition: "Os 2400 € que a seguradora pagou" },
            { id: "par-apolice", term: "Apólice", definition: "O documento com as regras do contrato" },
            { id: "par-exclusao", term: "Exclusão", definition: "Uma situação que o seguro não cobre" },
          ],
        },
      },
      {
        id: "atividade-seguro-ou-poupanca",
        type: "classify",
        title: "Seguro ou poupança?",
        instructions: "Pensa se o azar custaria muito ou pouco e escolhe a melhor proteção.",
        config: {
          categories: [
            { id: "seguro", label: "Seguro" },
            { id: "poupanca", label: "Poupança" },
          ],
          items: [
            { id: "item-incendio", label: "Um incêndio destrói a casa", correctCategoryId: "seguro" },
            { id: "item-phones", label: "Os auriculares de 35 € deixam de funcionar", correctCategoryId: "poupanca" },
            { id: "item-acidente", label: "Um acidente de carro fere outra pessoa", correctCategoryId: "seguro" },
            { id: "item-torneira", label: "Uma torneira pinga e o arranjo custa 25 €", correctCategoryId: "poupanca" },
            { id: "item-operacao", label: "Uma operação muito cara durante uma viagem ao estrangeiro", correctCategoryId: "seguro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "O que é o prémio de um seguro?",
        options: [
          { id: "opt-a", label: "O dinheiro que ganhas num sorteio" },
          { id: "opt-b", label: "O dinheiro que a seguradora te paga" },
          { id: "opt-c", label: "O preço que pagas pelo seguro" },
        ],
        correctOptionId: "opt-c",
        explanation: "O que a seguradora paga depois de um sinistro chama-se indemnização.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Um seguro custa 15 € por mês. Ao fim de 3 anos houve um sinistro e a seguradora pagou 3000 €. Quanto tinha sido pago em prémios?",
        options: [
          { id: "opt-a", label: "180 €" },
          { id: "opt-b", label: "540 €" },
          { id: "opt-c", label: "3000 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "15 € × 12 meses × 3 anos = 540 €.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Se passares um ano sem sinistros, a seguradora devolve-te o prémio.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Pagaste para estares protegido, mesmo que nada tenha acontecido.",
      },
    ],
  },
  moduloHtml,
);
