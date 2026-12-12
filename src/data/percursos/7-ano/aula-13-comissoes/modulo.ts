import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 7.º ano — "Comissões". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "comissoes",
    title: "Comissões",
    description: "Quanto custa pagar, transferir e levantar.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tem-comissao",
        type: "classify",
        title: "Costuma ter comissão?",
        instructions: "Diz se cada operação costuma ser grátis para o cliente ou se costuma ter um custo.",
        config: {
          categories: [
            { id: "gratis", label: "Grátis" },
            { id: "custo", label: "Costuma ter custo" },
          ],
          items: [
            { id: "item-lev-debito", label: "Levantar no Multibanco com cartão de débito", correctCategoryId: "gratis" },
            { id: "item-lev-credito", label: "Levantar dinheiro com cartão de crédito", correctCategoryId: "custo" },
            { id: "item-loja", label: "Pagar com cartão numa loja em Portugal", correctCategoryId: "gratis" },
            { id: "item-balcao", label: "Fazer uma transferência ao balcão", correctCategoryId: "custo" },
            { id: "item-precario", label: "Consultar o preçário do banco", correctCategoryId: "gratis" },
          ],
        },
      },
      {
        id: "atividade-custo-do-ano",
        type: "compare-offers",
        title: "12 transferências por ano",
        instructions:
          "A dona Fátima faz uma transferência por mês. Vê quanto custam as 12 em cada opção (valores de exemplo) e escolhe a mais barata.",
        config: {
          productLabel: "12 transferências",
          offers: [
            { id: "balcao", label: "Ao balcão: 6 € cada", originalPriceCents: 7200, discountPercent: 0 },
            { id: "telefone", label: "Por telefone: 3,50 € cada", originalPriceCents: 4200, discountPercent: 0 },
            { id: "app", label: "Pela aplicação: 0,50 € cada", originalPriceCents: 600, discountPercent: 0 },
          ],
          bestOfferId: "app",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Levantas 50 € com um cartão de crédito. A comissão é 4 € fixos mais 4% do valor. Quanto pagas?",
        options: [
          { id: "opt-a", label: "4 €" },
          { id: "opt-b", label: "6 €" },
          { id: "opt-c", label: "8 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "4% de 50 € são 2 €, e 4 € + 2 € = 6 €.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "Onde vês quanto o banco cobra por cada serviço, antes de o usares?",
        options: [
          { id: "opt-a", label: "No preçário" },
          { id: "opt-b", label: "No talão do Multibanco" },
          { id: "opt-c", label: "No verso do cartão" },
        ],
        correctOptionId: "opt-a",
        explanation: "O preçário é a lista das comissões e tem de estar no balcão e na internet.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Uma comissão de 2 € por mês custa 24 € por ano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. 2 € × 12 meses = 24 €.",
      },
    ],
  },
  moduloHtml,
);
