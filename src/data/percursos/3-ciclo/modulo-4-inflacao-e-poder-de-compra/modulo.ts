import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 4 do 3.º Ciclo — "Inflação e poder de compra".
 * Nova atividade "price-change": cesto de produtos com preços em dois anos
 * (2016 -> total 3,00 €; 2026 -> total 4,00 €, +33,3%), gráfico de barras
 * e poder de compra de um valor fixo de 12 €: 4 cestos em 2016, 3 em 2026.
 */
export const modulo4: Module = buildModule(
  {
    id: "inflacao-e-poder-de-compra",
    title: "Inflação e poder de compra",
    description: "O que é a inflação, como afeta o poder de compra e como se lê num gráfico simples.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cesto-produtos",
        type: "price-change",
        title: "Quanto custava antes?",
        instructions: "Compara os preços do cesto de produtos em 2016 e em 2026, e responde à pergunta no fim.",
        config: {
          yearThen: 2016,
          yearNow: 2026,
          fixedAmountCents: 1200,
          products: [
            { id: "pao", label: "Pão", priceThenCents: 100, priceNowCents: 150 },
            { id: "leite", label: "Leite (1 L)", priceThenCents: 80, priceNowCents: 100 },
            { id: "fruta", label: "Maçãs (1 kg)", priceThenCents: 120, priceNowCents: 150 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "O que é a inflação?",
        options: [
          { id: "opt-a", label: "A descida generalizada dos preços" },
          { id: "opt-b", label: "O aumento generalizado dos preços ao longo do tempo" },
          { id: "opt-c", label: "Um tipo de conta bancária" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Inflação é o aumento generalizado dos preços ao longo do tempo.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "Se os preços sobem e o teu dinheiro fica sempre no mesmo valor, o teu poder de compra desce.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Com o mesmo dinheiro consegues comprar menos coisas se os preços subirem.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "Porque é que guardar dinheiro parado, sem juros, pode ser arriscado a longo prazo?",
        options: [
          { id: "opt-a", label: "Porque o dinheiro pode perder poder de compra com a inflação" },
          { id: "opt-b", label: "Porque os bancos cobram para guardar notas" },
          { id: "opt-c", label: "Porque o dinheiro físico desaparece com o tempo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! Sem juros que compensem a inflação, o dinheiro parado pode comprar cada vez menos.",
      },
    ],
  },
  moduloHtml,
);
