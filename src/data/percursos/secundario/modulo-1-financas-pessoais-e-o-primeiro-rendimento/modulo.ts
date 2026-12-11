import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 1 do Ensino Secundário — "Finanças pessoais e o primeiro rendimento".
 * Nova atividade "payslip" (ler um recibo de vencimento fictício) e
 * atividade "match-pairs" (reutilizada) para os termos-chave do módulo.
 */
export const modulo1: Module = buildModule(
  {
    id: "financas-pessoais-e-o-primeiro-rendimento",
    title: "Finanças pessoais e o primeiro rendimento",
    description: "Rendimento bruto vs. líquido, descontos e como ler um recibo de vencimento.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-recibo-vencimento",
        type: "payslip",
        title: "Lê o recibo de vencimento",
        instructions:
          "O Rúben fez um estágio de verão. Calcula o total de descontos e o valor líquido antes de ver o recibo completo.",
        config: {
          employeeLabel: "Rúben Alves (estágio de verão)",
          monthLabel: "julho",
          grossCents: 90000,
          deductions: [
            { id: "seguranca-social", label: "Segurança Social (11%)", amountCents: 9900 },
            { id: "irs", label: "Retenção na fonte de IRS", amountCents: 5400 },
          ],
          allowanceCents: 10000,
        },
      },
      {
        id: "atividade-termos-recibo",
        type: "match-pairs",
        title: "Termos do primeiro emprego",
        instructions: "Associa cada termo à sua definição.",
        config: {
          pairs: [
            { id: "bruto", term: "Rendimento bruto", definition: "Valor acordado antes de descontos" },
            { id: "liquido", term: "Rendimento líquido", definition: "Valor que entra mesmo na conta" },
            { id: "irs-termo", term: "IRS", definition: "Imposto sobre o rendimento das pessoas" },
            {
              id: "seguranca-social-termo",
              term: "Segurança Social",
              definition: "Contribuição para pensões e apoios sociais",
            },
            {
              id: "subsidio-termo",
              term: "Subsídio de alimentação",
              definition: "Valor extra, normalmente sem desconto",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Qual é a diferença entre rendimento bruto e rendimento líquido?",
        options: [
          { id: "opt-a", label: "São a mesma coisa" },
          { id: "opt-b", label: "O líquido é o valor antes de descontos e o bruto depois" },
          { id: "opt-c", label: "O bruto é antes de descontos; o líquido é o que entra na conta" },
        ],
        correctOptionId: "opt-c",
        explanation: "Certo! O bruto é o valor acordado; o líquido é o que sobra depois dos descontos.",
      },
      {
        id: "pergunta-1-2",
        type: "true-false",
        prompt: "A Segurança Social e o IRS são exemplos de descontos normalmente presentes num recibo de vencimento.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! São os dois descontos mais comuns nos recibos de vencimento em Portugal.",
      },
      {
        id: "pergunta-1-3",
        type: "multiple-choice",
        prompt: "Se o bruto é 1000 € e os descontos somam 200 €, qual é o valor líquido (sem subsídios)?",
        options: [
          { id: "opt-a", label: "1200 €" },
          { id: "opt-b", label: "800 €" },
          { id: "opt-c", label: "200 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 1000 € − 200 € = 800 € de valor líquido.",
      },
    ],
  },
  moduloHtml,
);
