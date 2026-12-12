import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 7.º ano — "O extrato bancário". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "o-extrato-bancario",
    title: "O extrato bancário",
    description: "Ler movimentos a débito e a crédito.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-do-extrato",
        type: "match-pairs",
        title: "As palavras do extrato",
        instructions: "Liga cada palavra ao que quer dizer.",
        config: {
          pairs: [
            { id: "par-credito", term: "Movimento a crédito", definition: "Dinheiro que entra na conta" },
            { id: "par-debito", term: "Movimento a débito", definition: "Dinheiro que sai da conta" },
            { id: "par-disponivel", term: "Saldo disponível", definition: "O dinheiro que podes mesmo usar" },
            { id: "par-dd", term: "Débito direto", definition: "Autorização para uma empresa cobrar a conta todos os meses" },
            { id: "par-trf", term: "TRF", definition: "Transferência entre contas" },
          ],
        },
      },
      {
        id: "atividade-extrato-de-marco",
        type: "balance",
        title: "O extrato de março",
        instructions:
          "A conta da Elsa começou o mês com 50 €. Diz se cada movimento é uma entrada (crédito) ou uma saída (débito) e calcula o saldo final. Não te esqueças dos 50 € iniciais.",
        config: {
          startingBalanceCents: 5000,
          movements: [
            { id: "mov-trf-avo", label: "01-03 TRF AVÓ ROSA", amountCents: 2500, correctType: "receita" },
            { id: "mov-livraria", label: "04-03 COMPRA LIVRARIA", amountCents: 1250, correctType: "despesa" },
            { id: "mov-lev", label: "10-03 LEV MULTIBANCO", amountCents: 2000, correctType: "despesa" },
            { id: "mov-mesada", label: "15-03 TRF MESADA", amountCents: 3000, correctType: "receita" },
            { id: "mov-dd", label: "20-03 DD TELEMÓVEL", amountCents: 750, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "No extrato aparece \"12-05 COMPRA SUPERMERCADO 34,20 D\". O que quer dizer?",
        options: [
          { id: "opt-a", label: "Entraram 34,20 € na conta" },
          { id: "opt-b", label: "Saíram 34,20 € da conta" },
          { id: "opt-c", label: "O saldo da conta é 34,20 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "O \"D\" é de débito: foi uma compra e o dinheiro saiu.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "O saldo inicial é 120 €, os créditos somam 80 € e os débitos 95 €. Qual é o saldo final?",
        options: [
          { id: "opt-a", label: "105 €" },
          { id: "opt-b", label: "135 €" },
          { id: "opt-c", label: "295 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "120 € + 80 € − 95 € = 105 €.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "Num extrato, um movimento a crédito faz o saldo descer.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Um crédito é dinheiro que entra, por isso o saldo sobe.",
      },
    ],
  },
  moduloHtml,
);
