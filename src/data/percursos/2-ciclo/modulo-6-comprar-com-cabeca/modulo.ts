import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 6 do 2.º Ciclo — "Comprar com cabeça".
 * Tem 2 atividades: comparar ofertas (nova) e identificar técnicas de
 * publicidade (reutiliza a atividade "classify" já existente).
 */
export const modulo6: Module = buildModule(
  {
    id: "comprar-com-cabeca",
    title: "Comprar com cabeça",
    description: "Aprende a comparar preços, perceber descontos e reconhecer técnicas de publicidade.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-comparar-ofertas",
        type: "compare-offers",
        title: "Qual é a melhor oferta?",
        instructions: "Compara as duas ofertas para o mesmo produto e escolhe a mais barata.",
        config: {
          productLabel: "Ténis de desporto",
          offers: [
            { id: "oferta-a", label: "Loja A: 20 € com 20% de desconto", originalPriceCents: 2000, discountPercent: 20 },
            { id: "oferta-b", label: "Loja B: preço fixo de 15 €, sem desconto", originalPriceCents: 1500, discountPercent: 0 },
          ],
          bestOfferId: "oferta-b",
        },
      },
      {
        id: "atividade-tecnicas-publicidade",
        type: "classify",
        title: "É técnica de publicidade?",
        instructions: "Classifica cada frase de um anúncio fictício: é uma técnica de publicidade ou é informação simples?",
        config: {
          categories: [
            { id: "tecnica", label: "Técnica de publicidade" },
            { id: "informacao", label: "Informação simples" },
          ],
          items: [
            { id: "frase-so-hoje", label: "\"Só hoje! Últimas unidades!\"", correctCategoryId: "tecnica" },
            { id: "frase-preco", label: "\"Preço: 12,99 €\"", correctCategoryId: "informacao" },
            { id: "frase-famoso", label: "\"Usado pelo teu jogador favorito!\"", correctCategoryId: "tecnica" },
            { id: "frase-tamanhos", label: "\"Disponível do tamanho 34 ao 42\"", correctCategoryId: "informacao" },
            { id: "frase-todos-tem", label: "\"Toda a gente já tem o seu, e tu?\"", correctCategoryId: "tecnica" },
            { id: "frase-composicao", label: "\"Feito de algodão e poliéster\"", correctCategoryId: "informacao" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Um produto custa 20 € com 50% de desconto. Qual é o preço final?",
        options: [
          { id: "opt-a", label: "5 €" },
          { id: "opt-b", label: "10 €" },
          { id: "opt-c", label: "15 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 50% de desconto é dividir por 2: 20 € ÷ 2 = 10 €.",
      },
      {
        id: "pergunta-6-2",
        type: "true-false",
        prompt: "Um produto com desconto é sempre a opção mais barata.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! É preciso comparar sempre o preço final com outras lojas antes de decidir.",
      },
      {
        id: "pergunta-6-3",
        type: "multiple-choice",
        prompt: "O que é comprar por impulso?",
        options: [
          { id: "opt-a", label: "Comprar depois de comparar preços com calma" },
          { id: "opt-b", label: "Decidir comprar de repente, sem pensar" },
          { id: "opt-c", label: "Poupar dinheiro para um objetivo" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Comprar por impulso é decidir sem pensar, muitas vezes influenciado pela publicidade.",
      },
      {
        id: "pergunta-6-4",
        type: "multiple-choice",
        prompt: "O que aprendeste ao longo do percurso do 2.º Ciclo?",
        options: [
          { id: "opt-a", label: "A origem do dinheiro, prioridades, saldos, orçamentos, poupança e compras com cabeça" },
          { id: "opt-b", label: "Só a contar moedas" },
          { id: "opt-c", label: "Nada de novo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Parabéns! Aprendeste muito ao longo destes 6 módulos.",
      },
    ],
  },
  moduloHtml,
);
