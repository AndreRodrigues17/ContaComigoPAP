import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 12.º ano — "O recibo de vencimento completo". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "o-recibo-de-vencimento-completo",
    title: "O recibo de vencimento completo",
    description: "Bruto, Segurança Social, IRS e líquido.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-recibo-da-constanca",
        type: "payslip",
        title: "O recibo da Constança",
        instructions:
          "Este mês a Constança recebeu 1300 € de salário base e 100 € de prémio: 1400 € brutos. Desconta 11% para a Segurança Social, 144 € de IRS e 14 € de quota do sindicato. Recebe ainda 190 € de alimentação em cartão, sem descontos. Calcula o total de descontos e tudo o que recebe, contando com o cartão.",
        config: {
          employeeLabel: "Constança",
          monthLabel: "maio",
          grossCents: 140000,
          deductions: [
            { id: "seguranca-social", label: "Segurança Social (11%)", amountCents: 15400 },
            { id: "irs", label: "Retenção de IRS", amountCents: 14400 },
            { id: "sindicato", label: "Quota do sindicato", amountCents: 1400 },
          ],
          allowanceCents: 19000,
        },
      },
      {
        id: "atividade-abono-ou-desconto",
        type: "classify",
        title: "Abono ou desconto?",
        instructions: "Diz se cada linha do recibo soma ou tira.",
        config: {
          categories: [
            { id: "abono", label: "Abono" },
            { id: "desconto", label: "Desconto" },
          ],
          items: [
            { id: "item-base", label: "Salário base", correctCategoryId: "abono" },
            { id: "item-ss", label: "Segurança Social, 11%", correctCategoryId: "desconto" },
            { id: "item-noite", label: "Trabalho noturno", correctCategoryId: "abono" },
            { id: "item-irs", label: "Retenção de IRS", correctCategoryId: "desconto" },
            { id: "item-extra", label: "Horas extra", correctCategoryId: "abono" },
            { id: "item-falta", label: "Falta injustificada", correctCategoryId: "desconto" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Ganhas 1040 € e trabalhas 40 horas por semana. Quanto vale cada hora? (1040 × 12 ÷ 2080)",
        options: [
          { id: "opt-a", label: "6 €" },
          { id: "opt-b", label: "6,50 €" },
          { id: "opt-c", label: "26 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "1040 × 12 = 12 480, e 12 480 ÷ 2080 = 6 €.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "Fizeste horas extra e não aparecem no recibo. O que fazes primeiro?",
        options: [
          { id: "opt-a", label: "Esperas pelo fim do ano" },
          { id: "opt-b", label: "Deixas de ir trabalhar" },
          { id: "opt-c", label: "Falas com a empresa, com a lista das horas e o recibo na mão" },
        ],
        correctOptionId: "opt-c",
        explanation: "Muitas vezes é um erro. Se não resolverem, há a ACT e o sindicato.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Depois de conferires o recibo, podes deitá-lo fora.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Pode ser a tua única prova anos mais tarde. Guarda-o, nem que seja em PDF.",
      },
    ],
  },
  moduloHtml,
);
