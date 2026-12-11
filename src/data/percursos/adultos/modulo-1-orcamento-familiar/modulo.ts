import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 1 de Adultos — "Orçamento familiar".
 * Reutiliza a atividade "budget-planner" com um orçamento maior (agregado
 * familiar fictício) e a atividade "classify" para distinguir despesas
 * fixas, variáveis e ocasionais — sem componentes novos.
 */
export const modulo1: Module = buildModule(
  {
    id: "orcamento-familiar",
    title: "Orçamento familiar",
    description: "Rendimento do agregado, despesas fixas/variáveis/ocasionais e um orçamento mensal completo.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-orcamento-familia",
        type: "budget-planner",
        title: "O orçamento da família Costa",
        instructions:
          "Distribui o rendimento líquido mensal do agregado pelas categorias, respeitando os limites máximos indicados.",
        config: {
          totalCents: 220000,
          categories: [
            { id: "habitacao", label: "Habitação (renda ou prestação)", maxCents: 70000 },
            { id: "alimentacao-transportes", label: "Alimentação e transportes", maxCents: 75000 },
            { id: "saude-seguros-educacao", label: "Saúde, seguros e educação", maxCents: 35000 },
            { id: "lazer-e-imprevistos", label: "Lazer e imprevistos" },
            { id: "poupanca", label: "Poupança" },
          ],
        },
      },
      {
        id: "atividade-classificar-despesas",
        type: "classify",
        title: "Fixa, variável ou ocasional?",
        instructions: "Classifica cada despesa como fixa, variável ou ocasional.",
        config: {
          categories: [
            { id: "fixa", label: "Fixa" },
            { id: "variavel", label: "Variável" },
            { id: "ocasional", label: "Ocasional" },
          ],
          items: [
            { id: "desp-prestacao-casa", label: "Prestação do crédito habitação", correctCategoryId: "fixa" },
            { id: "desp-eletricidade", label: "Fatura da eletricidade", correctCategoryId: "variavel" },
            {
              id: "desp-reparacao-maquina",
              label: "Reparação da máquina de lavar roupa",
              correctCategoryId: "ocasional",
            },
            { id: "desp-ginasio", label: "Mensalidade do ginásio", correctCategoryId: "fixa" },
            { id: "desp-supermercado", label: "Compras de supermercado", correctCategoryId: "variavel" },
            { id: "desp-prenda", label: "Prenda de aniversário", correctCategoryId: "ocasional" },
            { id: "desp-combustivel", label: "Combustível do carro", correctCategoryId: "variavel" },
            { id: "desp-seguro-carro", label: "Prestação mensal do seguro automóvel", correctCategoryId: "fixa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Qual destas despesas é normalmente considerada uma despesa fixa?",
        options: [
          { id: "opt-a", label: "A renda ou a prestação da casa" },
          { id: "opt-b", label: "As compras do supermercado" },
          { id: "opt-c", label: "Uma reparação inesperada do carro" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! A renda ou prestação mantém-se praticamente igual todos os meses.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt:
          "Um agregado tem um rendimento líquido mensal de 2000 € e despesas totais (fixas, variáveis e ocasionais) de 1750 €. Qual é o saldo final desse mês?",
        options: [
          { id: "opt-a", label: "150 €" },
          { id: "opt-b", label: "250 €" },
          { id: "opt-c", label: "350 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Exato! 2000 € − 1750 € = 250 € de saldo, que pode ir, por exemplo, para a poupança.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "As \"fugas de dinheiro\" são despesas grandes e óbvias, fáceis de identificar de imediato.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation:
          "Certo! São normalmente pequenas despesas repetidas (como subscrições esquecidas) que só pesam quando somadas ao longo do tempo.",
      },
    ],
  },
  moduloHtml,
);
