import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 9.º ano — "Bruto e líquido". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "bruto-e-liquido",
    title: "Bruto e líquido",
    description: "Porque é que o salário \"encolhe\".",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-recibo-do-josue",
        type: "payslip",
        title: "O recibo do Josué",
        instructions:
          "O Josué ganha 1100 € brutos. Desconta 11% para a Segurança Social e 5% de IRS (taxa de exemplo). Recebe ainda 120 € de subsídio de alimentação, sem descontos. Calcula o total de descontos e o valor que chega à conta, já com o subsídio.",
        config: {
          employeeLabel: "Josué",
          monthLabel: "março",
          grossCents: 110000,
          deductions: [
            { id: "seguranca-social", label: "Segurança Social (11%)", amountCents: 12100 },
            { id: "irs", label: "Retenção de IRS (5%)", amountCents: 5500 },
          ],
          allowanceCents: 12000,
        },
      },
      {
        id: "atividade-linhas-do-recibo",
        type: "match-pairs",
        title: "Para que serve cada linha?",
        instructions: "Liga cada palavra do recibo ao que quer dizer.",
        config: {
          pairs: [
            { id: "par-bruto", term: "Salário bruto", definition: "O valor escrito no contrato" },
            { id: "par-ss", term: "Segurança Social", definition: "Paga pensões, baixas e subsídio de desemprego" },
            { id: "par-irs", term: "Retenção de IRS", definition: "Adiantamento do imposto do ano" },
            { id: "par-alimentacao", term: "Subsídio de alimentação", definition: "Ajuda para as refeições nos dias de trabalho" },
            { id: "par-liquido", term: "Salário líquido", definition: "O valor que chega à conta" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Alguém ganha 1000 € brutos. Quanto desconta para a Segurança Social?",
        options: [
          { id: "opt-a", label: "11 €" },
          { id: "opt-b", label: "110 €" },
          { id: "opt-c", label: "230 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "1000 × 0,11 = 110 €.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Durante o ano adiantaste 600 € de IRS e o imposto certo era 480 €. O que acontece?",
        options: [
          { id: "opt-a", label: "Pagas mais 120 €" },
          { id: "opt-b", label: "Não acontece nada" },
          { id: "opt-c", label: "Recebes 120 € de reembolso" },
        ],
        correctOptionId: "opt-c",
        explanation: "Adiantaste 600 € − 480 € = 120 € a mais, e as Finanças devolvem-te esse valor.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "Para fazer o orçamento do mês, deves usar o salário bruto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Só podes gastar o que chega à conta, que é o líquido.",
      },
    ],
  },
  moduloHtml,
);
