import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 3.º ano — "O mesmo produto, preços diferentes". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "o-mesmo-produto-precos-diferentes",
    title: "O mesmo produto, preços diferentes",
    description: "Comparar lojas e marcas.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-comparar-lapis",
        type: "compare-offers",
        title: "Onde é mais barato?",
        instructions: "A mesma caixa de lápis de cor está à venda em três lojas. Escolhe a loja onde custa menos.",
        config: {
          productLabel: "Caixa de 12 lápis de cor",
          offers: [
            { id: "loja-a", label: "Loja do Centro", originalPriceCents: 350, discountPercent: 0 },
            { id: "loja-b", label: "Papelaria da Escola", originalPriceCents: 290, discountPercent: 0 },
            { id: "loja-c", label: "Supermercado", originalPriceCents: 320, discountPercent: 0 },
          ],
          bestOfferId: "loja-b",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Um caderno custa 2 € na loja A e 1,50 € na loja B. Quanto poupas se comprares na loja B?",
        options: [
          { id: "opt-a", label: "50 cêntimos" },
          { id: "opt-b", label: "1,50 €" },
          { id: "opt-c", label: "2 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! 2 € menos 1,50 € dá 50 cêntimos de poupança.",
      },
      {
        id: "pergunta-10-2",
        type: "true-false",
        prompt: "Uma marca mais cara é sempre melhor.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Muitas vezes produtos de marcas mais baratas são parecidos e custam menos.",
      },
      {
        id: "pergunta-10-3",
        type: "multiple-choice",
        prompt: "Porque é que a coisa mais barata nem sempre é a melhor escolha?",
        options: [
          { id: "opt-a", label: "Porque pode estragar-se depressa e ter de ser comprada outra vez" },
          { id: "opt-b", label: "Porque as coisas baratas são sempre más" },
          { id: "opt-c", label: "Porque é proibido comprar barato" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Se se estraga logo, no fim acabas por gastar mais.",
      },
    ],
  },
  moduloHtml,
);
