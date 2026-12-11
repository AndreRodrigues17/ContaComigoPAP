import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 5 de Adultos — "Impostos, rendimentos e proteção".
 * Reutiliza "tax-calculator" (IVA + IRS por escalões fictícios), "classify"
 * (identificar burlas) e "match-pairs" (seguros e o risco que cobrem) —
 * sem componentes novos.
 */
export const modulo5: Module = buildModule(
  {
    id: "impostos-rendimentos-e-protecao",
    title: "Impostos, rendimentos e proteção",
    description: "IRS, IVA, Segurança Social, recibo de vencimento, seguros e como evitar burlas financeiras.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-iva-irs-adultos",
        type: "tax-calculator",
        title: "O IVA da Aline e o IRS do Bruno",
        instructions: "Calcula o valor do IVA de uma compra e o total de IRS de um rendimento anual, por escalões.",
        config: {
          vat: {
            productLabel: "Compra da Aline",
            priceWithoutVatCents: 8000,
            vatRatePercent: 23,
          },
          irs: {
            incomeLabel: "Rendimento anual do Bruno",
            incomeCents: 2400000,
            brackets: [
              { upToCents: 1200000, ratePercent: 14 },
              { upToCents: 2000000, ratePercent: 23 },
              { upToCents: 3000000, ratePercent: 30 },
              { upToCents: null, ratePercent: 37 },
            ],
          },
        },
      },
      {
        id: "atividade-identificar-burlas",
        type: "classify",
        title: "Burla ou mensagem segura?",
        instructions: "Classifica cada mensagem como \"Tentativa de burla\" ou \"Mensagem segura\".",
        config: {
          categories: [
            { id: "burla", label: "Tentativa de burla" },
            { id: "segura", label: "Mensagem segura" },
          ],
          items: [
            {
              id: "msg-pin-urgente",
              label: "\"A sua conta será bloqueada em 1 hora. Confirme o PIN neste link.\"",
              correctCategoryId: "burla",
            },
            {
              id: "msg-lucro-garantido",
              label: "\"Invista 500 € hoje e receba 5000 € garantidos em 1 semana!\"",
              correctCategoryId: "burla",
            },
            {
              id: "msg-extrato-mensal",
              label: "Notificação da app do banco a informar que o extrato mensal já está disponível.",
              correctCategoryId: "segura",
            },
            {
              id: "msg-pagamento-antecipado-premio",
              label: "\"Ganhou um prémio! Envie 50 € de taxa de desbloqueio para o receber.\"",
              correctCategoryId: "burla",
            },
          ],
        },
      },
      {
        id: "atividade-seguros",
        type: "match-pairs",
        title: "Seguros e o que cobrem",
        instructions: "Associa cada tipo de seguro ao risco que normalmente cobre.",
        config: {
          pairs: [
            { id: "seguro-vida", term: "Seguro de vida", definition: "Protege a família em caso de morte ou invalidez do segurado." },
            { id: "seguro-saude", term: "Seguro de saúde", definition: "Cobre despesas médicas, consultas e tratamentos." },
            { id: "seguro-habitacao", term: "Seguro de habitação", definition: "Protege a casa contra danos como incêndio ou inundação." },
            { id: "seguro-automovel", term: "Seguro automóvel", definition: "Obrigatório para quem tem carro; cobre pelo menos danos a terceiros." },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "O que é a retenção na fonte?",
        options: [
          { id: "opt-a", label: "O valor de IRS já descontado mensalmente no recibo de vencimento" },
          { id: "opt-b", label: "Um imposto pago só por trabalhadores independentes" },
          { id: "opt-c", label: "O nome do reembolso de IRS" },
        ],
        correctOptionId: "opt-a",
        explanation:
          "Certo! É um adiantamento mensal do IRS anual, ajustado depois com reembolso ou pagamento adicional.",
      },
      {
        id: "pergunta-5-2",
        type: "true-false",
        prompt: "Uma instituição séria pode pedir o PIN completo do cartão por mensagem, se disser que é urgente.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! Nenhuma instituição séria pede o PIN ou a palavra-passe completa por mensagem, telefone ou email.",
      },
      {
        id: "pergunta-5-3",
        type: "multiple-choice",
        prompt: "Qual destes seguros é obrigatório para quem tem um carro?",
        options: [
          { id: "opt-a", label: "Seguro de vida" },
          { id: "opt-b", label: "Seguro automóvel" },
          { id: "opt-c", label: "Seguro de saúde" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! O seguro automóvel é obrigatório, cobrindo pelo menos danos a terceiros.",
      },
    ],
  },
  moduloHtml,
);
