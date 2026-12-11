import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 6 de Adultos — "Reforma, investimento e planeamento". Última
 * paragem do percurso: novas atividades "retirement-sim" (juro composto ao
 * longo de décadas, nominal vs. real) e "fees-impact" (efeito de comissões
 * de gestão ao longo de 30 anos), mais "risk-classify" (reutilizada), com
 * conclusão especial de fim de percurso e de fim do programa inteiro
 * (incluída no modulo.html).
 */
export const modulo6: Module = buildModule(
  {
    id: "reforma-investimento-e-planeamento",
    title: "Reforma, investimento e planeamento",
    description: "Pensões, PPR, juro composto a longo prazo, comissões de gestão, risco, herança e sinais de burla.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-ppr-nuno",
        type: "retirement-sim",
        title: "O PPR do Nuno",
        instructions:
          "O Nuno tem 30 anos e planeia reformar-se aos 65. Estima quanto vai acumular, poupando 150 € por mês a uma taxa de retorno de 5% ao ano, considerando também a inflação.",
        config: {
          scenarioLabel: "O Nuno começa aos 30 anos, com 150 € por mês, a uma taxa de retorno de 5% ao ano.",
          currentAge: 30,
          retirementAge: 65,
          monthlyContributionCents: 15000,
          annualReturnRatePercent: 5,
          annualInflationPercent: 2,
        },
      },
      {
        id: "atividade-comissoes-vera",
        type: "fees-impact",
        title: "As comissões da Vera",
        instructions:
          "A Vera tem 10 000 € para investir durante 30 anos, a uma taxa de retorno bruta de 6% ao ano. Compara o resultado com uma comissão de gestão de 0,3% e com uma de 2% ao ano.",
        config: {
          scenarioLabel: "Capital inicial de 10 000 €, retorno bruto de 6% ao ano, ao longo de 30 anos.",
          capitalCents: 1000000,
          grossAnnualReturnPercent: 6,
          years: 30,
          lowFeePercent: 0.3,
          highFeePercent: 2,
        },
      },
      {
        id: "atividade-perfil-risco-duarte",
        type: "risk-classify",
        title: "O perfil de risco do Duarte",
        instructions: "Classifica cada produto fictício pelo seu nível de risco e de liquidez.",
        config: {
          products: [
            {
              id: "conta-poupanca",
              label: "Conta poupança (produto fictício)",
              correctRisk: "baixo",
              correctLiquidity: "alta",
            },
            {
              id: "ppr-fundo",
              label: "PPR em fundo misto (produto fictício)",
              correctRisk: "medio",
              correctLiquidity: "baixa",
            },
            {
              id: "obrigacao-tesouro",
              label: "Obrigação do Tesouro (produto fictício)",
              correctRisk: "baixo",
              correctLiquidity: "media",
            },
            {
              id: "acoes-diversificadas",
              label: "Carteira de ações diversificada (produto fictício)",
              correctRisk: "alto",
              correctLiquidity: "alta",
            },
            {
              id: "criptoativo",
              label: "Criptoativo especulativo (produto fictício)",
              correctRisk: "alto",
              correctLiquidity: "media",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Porque é que começar a poupar para a reforma mais cedo costuma fazer tanta diferença?",
        options: [
          { id: "opt-a", label: "Porque o dinheiro tem mais tempo para beneficiar do juro composto" },
          { id: "opt-b", label: "Porque as taxas de juro são sempre mais altas para quem começa mais cedo" },
          { id: "opt-c", label: "Na prática, não faz diferença nenhuma" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Mais tempo significa mais períodos em que os juros já ganhos também geram novos juros.",
      },
      {
        id: "pergunta-6-2",
        type: "true-false",
        prompt: "O valor real de uma poupança, ajustado à inflação, pode ser bastante inferior ao valor nominal acumulado.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! A inflação reduz o poder de compra, por isso o valor real costuma ser menor do que o nominal.",
      },
      {
        id: "pergunta-6-3",
        type: "multiple-choice",
        prompt: "Porque é que uma comissão de gestão de 2% ao ano, em vez de 0,3%, pode fazer tanta diferença ao longo de 30 anos?",
        options: [
          { id: "opt-a", label: "Porque o efeito acumula-se ano após ano, através do juro composto sobre uma base menor" },
          { id: "opt-b", label: "Na prática não faz diferença nenhuma a longo prazo" },
          { id: "opt-c", label: "Porque as comissões só se pagam uma única vez, no início" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Comissões mais altas reduzem a base que compõe juros, e esse efeito cresce ao longo de décadas.",
      },
      {
        id: "pergunta-6-4",
        type: "multiple-choice",
        prompt: "Qual destes é um sinal de alerta claro de possível burla de investimento?",
        options: [
          { id: "opt-a", label: "Promessa de lucro garantido e sem qualquer risco" },
          { id: "opt-b", label: "Explicação clara dos riscos e prazos envolvidos" },
          { id: "opt-c", label: "Sugestão de diversificar entre vários produtos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! Retorno garantido e sem risco ao mesmo tempo é quase sempre um sinal de perigo.",
      },
    ],
  },
  moduloHtml,
);
