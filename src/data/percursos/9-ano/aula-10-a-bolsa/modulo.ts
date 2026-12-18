import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 9.º ano — "A bolsa". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "a-bolsa",
    title: "A bolsa",
    description: "O que são ações.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-contas-da-teresa",
        type: "balance",
        title: "A Teresa ganhou ou perdeu?",
        instructions:
          "A Teresa comprou 10 ações da Rodaviva a 20 € e vendeu-as a 23 €. Pagou comissões nas duas operações. Diz se cada valor entra ou sai e calcula quanto ganhou ao todo, antes de impostos.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-compra", label: "Compra de 10 ações a 20 €", amountCents: 20000, correctType: "despesa" },
            { id: "mov-comissao-compra", label: "Comissão de compra", amountCents: 500, correctType: "despesa" },
            { id: "mov-dividendo", label: "Dividendos recebidos", amountCents: 800, correctType: "receita" },
            { id: "mov-venda", label: "Venda de 10 ações a 23 €", amountCents: 23000, correctType: "receita" },
            { id: "mov-comissao-venda", label: "Comissão de venda", amountCents: 500, correctType: "despesa" },
          ],
        },
      },
      {
        id: "atividade-cotacao",
        type: "classify",
        title: "A cotação tende a subir ou a descer?",
        instructions: "Lê cada notícia sobre a Rodaviva e diz o que tende a acontecer ao preço da ação.",
        config: {
          categories: [
            { id: "subir", label: "Subir" },
            { id: "descer", label: "Descer" },
          ],
          items: [
            { id: "item-lucros", label: "Os lucros foram o dobro do esperado", correctCategoryId: "subir" },
            { id: "item-defeito", label: "Um modelo tem de ser retirado das lojas", correctCategoryId: "descer" },
            { id: "item-fabrica", label: "Um incêndio parou a fábrica", correctCategoryId: "descer" },
            { id: "item-contrato", label: "Uma grande cadeia de lojas encomendou 50 000 pares", correctCategoryId: "subir" },
            { id: "item-rival", label: "Uma rival lançou uns patins melhores e mais baratos", correctCategoryId: "descer" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "O que é um dividendo?",
        options: [
          { id: "opt-a", label: "Uma parte do lucro paga aos acionistas" },
          { id: "opt-b", label: "O preço de uma ação" },
          { id: "opt-c", label: "Uma comissão do banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "Só há dividendos se a empresa decidir distribuir lucros.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "Compraste 20 ações a 15 €. Hoje valem 12 € cada. Se venderes, quanto perdes, sem contar comissões?",
        options: [
          { id: "opt-a", label: "3 €" },
          { id: "opt-b", label: "60 €" },
          { id: "opt-c", label: "240 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Perdes 3 € em cada ação, e 20 × 3 € = 60 €.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Se o PSI descer 1%, todas as ações portuguesas desceram 1%.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O índice junta várias empresas: umas podem subir e outras descer.",
      },
    ],
  },
  moduloHtml,
);
