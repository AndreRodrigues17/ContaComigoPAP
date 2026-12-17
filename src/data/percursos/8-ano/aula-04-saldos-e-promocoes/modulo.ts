import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 8.º ano — "Saldos e promoções". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "saldos-e-promocoes",
    title: "Saldos e promoções",
    description: "O que a lei obriga a mostrar.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-a-loja-pode",
        type: "classify",
        title: "A loja pode fazer isto?",
        instructions: "Usa as regras da aula e decide.",
        config: {
          categories: [
            { id: "pode", label: "Pode" },
            { id: "nao-pode", label: "Não pode" },
          ],
          items: [
            { id: "item-outubro", label: "Fazer saldos em outubro, depois de avisar a ASAE", correctCategoryId: "pode" },
            { id: "item-subir", label: "Subir o preço na véspera e anunciar um desconto maior", correctCategoryId: "nao-pode" },
            { id: "item-ano-todo", label: "Estar em saldos o ano inteiro", correctCategoryId: "nao-pode" },
            { id: "item-dois-precos", label: "Mostrar na etiqueta o preço anterior e o novo", correctCategoryId: "pode" },
            { id: "item-garantia", label: "Recusar a garantia porque o produto estava em saldo", correctCategoryId: "nao-pode" },
            { id: "item-lancamento", label: "Fazer uma promoção para lançar um produto", correctCategoryId: "pode" },
          ],
        },
      },
      {
        id: "atividade-melhor-desconto",
        type: "compare-offers",
        title: "O maior desconto é o melhor?",
        instructions: "As mesmas sapatilhas em três lojas. Compara os preços finais e escolhe o mais baixo.",
        config: {
          productLabel: "Sapatilhas",
          offers: [
            { id: "loja-a", label: "Loja A", originalPriceCents: 9000, discountPercent: 40 },
            { id: "loja-b", label: "Loja B", originalPriceCents: 6000, discountPercent: 20 },
            { id: "loja-c", label: "Loja C", originalPriceCents: 5500, discountPercent: 0 },
          ],
          bestOfferId: "loja-b",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Uma camisola passou de 50 € para 35 €. De quanto é o desconto?",
        options: [
          { id: "opt-a", label: "15%" },
          { id: "opt-b", label: "30%" },
          { id: "opt-c", label: "35%" },
        ],
        correctOptionId: "opt-b",
        explanation: "O desconto é 15 €, e 15 a dividir por 50 dá 0,30, ou seja, 30%.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "A partir de que preço se conta o desconto?",
        options: [
          { id: "opt-a", label: "Do preço mais baixo dos últimos 30 dias naquela loja" },
          { id: "opt-b", label: "Do preço mais alto do último ano" },
          { id: "opt-c", label: "Do preço que a loja quiser" },
        ],
        correctOptionId: "opt-a",
        explanation: "A lei usa o preço mais baixo dos 30 dias anteriores para evitar descontos inventados.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "\"Até −70%\" quer dizer que todos os produtos têm 70% de desconto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Alguns produtos chegam aos 70%, mas os outros têm menos.",
      },
    ],
  },
  moduloHtml,
);
