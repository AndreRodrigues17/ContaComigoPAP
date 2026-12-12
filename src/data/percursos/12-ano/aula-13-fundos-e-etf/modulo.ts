import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 12.º ano — "Fundos e ETF". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "fundos-e-etf",
    title: "Fundos e ETF",
    description: "Investir a longo prazo com custos baixos.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-custo-ao-longo-dos-anos",
        type: "fees-impact",
        title: "Quanto custa uma comissão?",
        instructions:
          "A Violeta e o Ambrósio investem 5000 € durante 25 anos, com a mesma rendibilidade antes de custos (5% ao ano, taxa de exemplo). Só muda a comissão. Compara os dois resultados e responde.",
        config: {
          scenarioLabel: "Capital inicial de 5000 €, retorno bruto de 5% ao ano, ao longo de 25 anos.",
          capitalCents: 500000,
          grossAnnualReturnPercent: 5,
          years: 25,
          lowFeePercent: 0.2,
          highFeePercent: 1.8,
        },
      },
      {
        id: "atividade-faz-sentido-investir",
        type: "classify",
        title: "Faz sentido num ETF de ações?",
        instructions: "Um ETF de ações pode descer muito num ano mau. Diz se faz sentido pôr lá cada dinheiro.",
        config: {
          categories: [
            { id: "pode", label: "Pode fazer sentido" },
            { id: "nao", label: "Não faz sentido" },
          ],
          items: [
            { id: "item-renda", label: "O dinheiro da renda do mês que vem", correctCategoryId: "nao" },
            { id: "item-20", label: "50 € por mês para daqui a 20 anos", correctCategoryId: "pode" },
            { id: "item-emergencia", label: "O fundo de emergência", correctCategoryId: "nao" },
            { id: "item-emprestado", label: "Dinheiro de um crédito pessoal", correctCategoryId: "nao" },
            { id: "item-reforma", label: "Uma parte da poupança para a reforma, aos 25 anos", correctCategoryId: "pode" },
            { id: "item-carta", label: "O dinheiro da carta de condução, daqui a 8 meses", correctCategoryId: "nao" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "O que faz um fundo de índice?",
        options: [
          { id: "opt-a", label: "Garante que nunca perdes" },
          { id: "opt-b", label: "Escolhe as empresas que vão subir" },
          { id: "opt-c", label: "Copia uma lista de empresas, sem tentar adivinhar" },
        ],
        correctOptionId: "opt-c",
        explanation: "Por não precisar de uma equipa a escolher, costuma ter custos mais baixos.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "Queres investir 100 € e a corretora cobra 4 € por cada compra. Quanto perdes logo à partida?",
        options: [
          { id: "opt-a", label: "4%" },
          { id: "opt-b", label: "0,4%" },
          { id: "opt-c", label: "Nada, o TER já inclui" },
        ],
        correctOptionId: "opt-a",
        explanation: "4 ÷ 100 = 4%. A comissão da corretora não está no TER.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Um ETF com muitas empresas não pode descer.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Diversificar protege de uma empresa má, mas não de uma crise geral.",
      },
    ],
  },
  moduloHtml,
);
