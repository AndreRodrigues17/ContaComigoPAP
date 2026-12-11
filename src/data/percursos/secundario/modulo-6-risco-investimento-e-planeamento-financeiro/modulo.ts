import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 6 do Ensino Secundário — "Risco, investimento e planeamento
 * financeiro". Última paragem do percurso: nova atividade "risk-classify"
 * (risco e liquidez) e nova atividade "diversification" (cenários fixos),
 * seguidas de perguntas de revisão de todo o percurso e conclusão especial
 * de fim de percurso (incluída no modulo.html).
 */
export const modulo6: Module = buildModule(
  {
    id: "risco-investimento-e-planeamento-financeiro",
    title: "Risco, investimento e planeamento financeiro",
    description: "Risco e retorno, diversificação, tipos de produtos financeiros e sinais de alerta de burlas.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-risco-liquidez",
        type: "risk-classify",
        title: "Risco e liquidez de produtos financeiros",
        instructions: "Classifica cada produto fictício pelo seu nível de risco e de liquidez.",
        config: {
          products: [
            {
              id: "deposito-prazo",
              label: "Depósito a prazo (produto fictício)",
              correctRisk: "baixo",
              correctLiquidity: "media",
            },
            {
              id: "certificado-aforro",
              label: "Certificado de aforro (produto fictício)",
              correctRisk: "baixo",
              correctLiquidity: "media",
            },
            {
              id: "obrigacao",
              label: "Obrigação de uma empresa (produto fictício)",
              correctRisk: "medio",
              correctLiquidity: "media",
            },
            {
              id: "acao",
              label: "Ação de uma empresa (produto fictício)",
              correctRisk: "alto",
              correctLiquidity: "alta",
            },
            {
              id: "etf",
              label: "ETF diversificado (produto fictício)",
              correctRisk: "medio",
              correctLiquidity: "alta",
            },
          ],
        },
      },
      {
        id: "atividade-diversificacao",
        type: "diversification",
        title: "Concentrar ou diversificar?",
        instructions:
          "Compara o resultado de investir 1000 € numa só posição com investir os mesmos 1000 € distribuídos por três posições diferentes, em três cenários de mercado fictícios.",
        config: {
          totalInvestedCents: 100000,
          concentratedPortfolio: [{ id: "unica", label: "Posição única", amountCents: 100000, returnMultiplier: 1 }],
          diversifiedPortfolio: [
            { id: "parte-a", label: "Posição A", amountCents: 40000, returnMultiplier: 1 },
            { id: "parte-b", label: "Posição B", amountCents: 30000, returnMultiplier: 0.3 },
            { id: "parte-c", label: "Posição C", amountCents: 30000, returnMultiplier: -0.2 },
          ],
          scenarios: [
            { id: "bom", label: "Cenário bom", returnPercent: 20 },
            { id: "medio", label: "Cenário médio", returnPercent: 5 },
            { id: "mau", label: "Cenário mau", returnPercent: -30 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Qual é a relação típica entre risco e retorno potencial?",
        options: [
          { id: "opt-a", label: "Não há relação nenhuma" },
          { id: "opt-b", label: "Potencial de retorno mais alto tende a vir associado a mais risco" },
          { id: "opt-c", label: "Quanto mais risco, mais garantido é o ganho" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Retorno potencial mais alto costuma vir associado a mais risco.",
      },
      {
        id: "pergunta-6-2",
        type: "true-false",
        prompt: "Diversificar reduz o risco de perdas extremas, mas também tende a reduzir o ganho máximo possível.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! É o compromisso da diversificação: menos extremos, para os dois lados.",
      },
      {
        id: "pergunta-6-3",
        type: "multiple-choice",
        prompt: "Qual destes é um sinal de alerta comum de possível burla financeira?",
        options: [
          { id: "opt-a", label: "Explicações claras sobre riscos e prazos" },
          { id: "opt-b", label: "Promessa de retorno alto, rápido e garantido ao mesmo tempo" },
          { id: "opt-c", label: "Sugestão de diversificar entre vários produtos" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Retorno alto e garantido ao mesmo tempo é quase sempre um sinal de perigo.",
      },
      {
        id: "pergunta-6-4",
        type: "multiple-choice",
        prompt: "Revendo o percurso: porque é que a TAEG é mais útil do que a TAN para comparar créditos?",
        options: [
          { id: "opt-a", label: "Porque inclui juros e outros custos associados ao crédito" },
          { id: "opt-b", label: "Porque é sempre mais baixa do que a TAN" },
          { id: "opt-c", label: "A TAEG e a TAN são exatamente a mesma coisa" },
        ],
        correctOptionId: "opt-a",
        explanation: "Exato! A TAEG dá uma visão mais completa do custo real de um crédito.",
      },
    ],
  },
  moduloHtml,
);
