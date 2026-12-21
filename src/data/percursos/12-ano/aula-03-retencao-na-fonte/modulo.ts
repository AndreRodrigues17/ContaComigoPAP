import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 12.º ano — "Retenção na fonte". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "retencao-na-fonte",
    title: "Retenção na fonte",
    description: "O IRS adiantado todos os meses.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-recibo-da-madalena",
        type: "payslip",
        title: "O recibo da Madalena",
        instructions:
          "A Madalena ganha 1200 € brutos. Desconta 11% para a Segurança Social e retém 96 € de IRS. Recebe ainda 130 € de subsídio de alimentação, sem descontos. Calcula o total de descontos e o valor que chega à conta, já com o subsídio.",
        config: {
          employeeLabel: "Madalena",
          monthLabel: "outubro",
          grossCents: 120000,
          deductions: [
            { id: "seguranca-social", label: "Segurança Social (11%)", amountCents: 13200 },
            { id: "irs", label: "Retenção de IRS", amountCents: 9600 },
          ],
          allowanceCents: 13000,
        },
      },
      {
        id: "atividade-recebe-ou-paga",
        type: "match-pairs",
        title: "Recebe ou paga?",
        instructions: "Compara o que cada pessoa adiantou com o imposto certo do ano e liga-a ao resultado.",
        config: {
          pairs: [
            { id: "par-recebe-180", term: "Adiantou 1300 €, o imposto é 1120 €", definition: "Recebe 180 €" },
            { id: "par-paga-110", term: "Adiantou 900 €, o imposto é 1010 €", definition: "Paga 110 €" },
            { id: "par-zero", term: "Adiantou 750 €, o imposto é 750 €", definition: "Não recebe nem paga" },
            { id: "par-tudo", term: "Adiantou 240 €, o imposto é 0 €", definition: "Recebe 240 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "O que quer dizer receber um reembolso de IRS?",
        options: [
          { id: "opt-a", label: "Que o Estado te deu um prémio" },
          { id: "opt-b", label: "Que adiantaste mais do que o imposto certo" },
          { id: "opt-c", label: "Que não pagaste IRS nenhum" },
        ],
        correctOptionId: "opt-b",
        explanation: "Devolvem-te a diferença. Era dinheiro teu.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "A retenção de um mês desceu para metade, mas o imposto do ano é o mesmo. O que acontece?",
        options: [
          { id: "opt-a", label: "Recebes mais agora, e o acerto do ano seguinte conta com isso" },
          { id: "opt-b", label: "Deixas de pagar IRS para sempre" },
          { id: "opt-c", label: "A empresa fica com a diferença" },
        ],
        correctOptionId: "opt-a",
        explanation: "Adiantar menos não muda o imposto do ano. Muda só quando o pagas.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Duas pessoas com o mesmo salário podem ter retenções diferentes.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. A tabela também olha para o estado civil e para os filhos.",
      },
    ],
  },
  moduloHtml,
);
