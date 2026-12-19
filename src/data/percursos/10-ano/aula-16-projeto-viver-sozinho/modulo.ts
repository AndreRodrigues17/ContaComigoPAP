import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 10.º ano — "Projeto: viver sozinho". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-viver-sozinho",
    title: "Projeto: viver sozinho",
    description: "Orçamento de um ano de vida independente.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-contas-do-ano",
        type: "match-pairs",
        title: "Do mês para o ano",
        instructions: "Faz as contas do plano do Benjamim e liga cada uma ao resultado.",
        config: {
          pairs: [
            { id: "par-salarios", term: "14 pagamentos de 950 €", definition: "13 300 €" },
            { id: "par-renda", term: "Renda de 380 € durante um ano", definition: "4560 €" },
            { id: "par-ocasionais", term: "Guardar por mês para 480 € de despesas ocasionais", definition: "40 €" },
            { id: "par-subida", term: "Renda que sobe 25 € nos últimos 6 meses", definition: "150 €" },
            { id: "par-fundo", term: "Fundo de 3 meses, com despesas de 900 € por mês", definition: "2700 €" },
          ],
        },
      },
      {
        id: "atividade-balanco-do-ano",
        type: "balance",
        title: "Como acaba o ano?",
        instructions:
          "Este é o primeiro ano do Benjamim por conta própria. Diz se cada valor entra ou sai e calcula quanto sobra.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-salarios", label: "Salários e subsídios do ano", amountCents: 1330000, correctType: "receita" },
            { id: "mov-casa", label: "Renda e contas da casa", amountCents: 540000, correctType: "despesa" },
            { id: "mov-entrada", label: "Caução e móveis", amountCents: 95000, correctType: "despesa" },
            { id: "mov-comida", label: "Alimentação", amountCents: 276000, correctType: "despesa" },
            { id: "mov-transportes", label: "Transportes e telemóvel", amountCents: 66000, correctType: "despesa" },
            { id: "mov-outras", label: "Saúde, roupa, lazer e ocasionais", amountCents: 180000, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "No teu plano sobram 900 € no ano, mas em março o saldo é −300 €. O plano funciona?",
        options: [
          { id: "opt-a", label: "Sim, o que conta é o total do ano" },
          { id: "opt-b", label: "Ainda não: em março não há dinheiro para pagar tudo" },
          { id: "opt-c", label: "Sim, porque março tem 31 dias" },
        ],
        correctOptionId: "opt-b",
        explanation: "É preciso juntar antes, adiar uma despesa ou baixar outra.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Recebes 14 pagamentos de 1000 € e gastas 1050 € por mês. Quanto sobra no ano?",
        options: [
          { id: "opt-a", label: "1400 €" },
          { id: "opt-b", label: "Nada, faltam 600 €" },
          { id: "opt-c", label: "950 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Entram 14 000 € e saem 12 × 1050 € = 12 600 €. Sobram 1400 €.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Um bom plano também deve dizer o que fazes se alguma coisa correr mal.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Num ano inteiro, aparece sempre algum imprevisto.",
      },
    ],
  },
  moduloHtml,
);
