import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 6.º ano — "Comprar online". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "comprar-online",
    title: "Comprar online",
    description: "Sites seguros, portes e 14 dias para devolver.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-sinais-do-site",
        type: "classify",
        title: "Sinal de confiança ou de alerta?",
        instructions: "Diz se cada sinal num site de compras dá confiança ou se deve deixar-te desconfiado.",
        config: {
          categories: [
            { id: "confianca", label: "Confiança" },
            { id: "alerta", label: "Alerta" },
          ],
          items: [
            { id: "item-https", label: "Endereço com \"https\" e cadeado", correctCategoryId: "confianca" },
            { id: "item-preco-baixo", label: "Ténis de marca a 90% de desconto", correctCategoryId: "alerta" },
            { id: "item-opinioes", label: "Muitas opiniões de clientes verdadeiros", correctCategoryId: "confianca" },
            { id: "item-erros", label: "Texto cheio de erros e sem morada da empresa", correctCategoryId: "alerta" },
            { id: "item-devolucao", label: "Regras de devolução claras", correctCategoryId: "confianca" },
            { id: "item-pressa", label: "\"Só hoje! Compre nos próximos 5 minutos!\"", correctCategoryId: "alerta" },
          ],
        },
      },
      {
        id: "atividade-preco-com-portes",
        type: "compare-offers",
        title: "O preço com portes",
        instructions: "A mesma capa de telemóvel está em três sites, com portes diferentes. Escolhe a que sai mais barata no fim.",
        config: {
          productLabel: "Capa de telemóvel (preço final com portes)",
          offers: [
            { id: "site-a", label: "Site A: 8 € + 6 € de portes", originalPriceCents: 1400, discountPercent: 0 },
            { id: "site-b", label: "Site B: 11 € com envio grátis", originalPriceCents: 1100, discountPercent: 0 },
            { id: "site-c", label: "Site C: 9 € + 4 € de portes", originalPriceCents: 1300, discountPercent: 0 },
          ],
          bestOfferId: "site-b",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Um livro custa 12 € e os portes 4 €. Qual é o preço final?",
        options: [
          { id: "opt-a", label: "8 €" },
          { id: "opt-b", label: "12 €" },
          { id: "opt-c", label: "16 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "12 € + 4 € = 16 €.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "Quantos dias tens, normalmente, para devolver uma compra online feita numa loja europeia?",
        options: [
          { id: "opt-a", label: "2 dias" },
          { id: "opt-b", label: "14 dias" },
          { id: "opt-c", label: "1 ano" },
        ],
        correctOptionId: "opt-b",
        explanation: "São 14 dias, mesmo sem dar uma razão.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "Um preço muito abaixo do normal num site desconhecido pode ser uma burla.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Se parece bom demais para ser verdade, desconfia.",
      },
    ],
  },
  moduloHtml,
);
