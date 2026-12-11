import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 3.º ano — "De onde vem o dinheiro da família?". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "de-onde-vem-o-dinheiro-da-familia",
    title: "De onde vem o dinheiro da família?",
    description: "O trabalho dá rendimento.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-profissoes",
        type: "match-pairs",
        title: "Quem faz o quê?",
        instructions: "Liga cada profissão ao trabalho que essa pessoa faz.",
        config: {
          pairs: [
            { id: "par-padeiro", term: "Padeiro", definition: "Faz pão" },
            { id: "par-professora", term: "Professora", definition: "Ensina os alunos" },
            { id: "par-medica", term: "Médica", definition: "Trata pessoas doentes" },
            { id: "par-bombeiro", term: "Bombeiro", definition: "Apaga fogos e salva pessoas" },
            { id: "par-agricultor", term: "Agricultor", definition: "Cultiva fruta e legumes" },
          ],
        },
      },
      {
        id: "atividade-entra-ou-sai",
        type: "classify",
        title: "Entra ou sai dinheiro?",
        instructions: "Em cada situação, o dinheiro entra em casa ou sai de casa?",
        config: {
          categories: [
            { id: "entra", label: "Entra dinheiro" },
            { id: "sai", label: "Sai dinheiro" },
          ],
          items: [
            { id: "item-salario", label: "A mãe recebe o salário", correctCategoryId: "entra" },
            { id: "item-luz", label: "O pai paga a conta da luz", correctCategoryId: "sai" },
            { id: "item-fruta", label: "O tio vende fruta no mercado", correctCategoryId: "entra" },
            { id: "item-supermercado", label: "A família faz compras no supermercado", correctCategoryId: "sai" },
            { id: "item-renda", label: "Os pais pagam a casa", correctCategoryId: "sai" },
            { id: "item-trabalho", label: "A avó é paga por costurar roupa", correctCategoryId: "entra" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "De onde vem a maior parte do dinheiro de uma família?",
        options: [
          { id: "opt-a", label: "Do trabalho dos adultos" },
          { id: "opt-b", label: "Das máquinas de multibanco" },
          { id: "opt-c", label: "Das prendas de aniversário" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O dinheiro vem do trabalho. O multibanco só entrega dinheiro que já foi ganho antes.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Como se chama o dinheiro que uma pessoa recebe pelo seu trabalho?",
        options: [
          { id: "opt-a", label: "Troco" },
          { id: "opt-b", label: "Salário" },
          { id: "opt-c", label: "Prémio" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! O salário é o dinheiro recebido pelo trabalho, normalmente uma vez por mês.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Todo o trabalho é pago com dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Ajudar em casa ou ajudar os outros também é trabalho, mesmo sem ser pago.",
      },
    ],
  },
  moduloHtml,
);
