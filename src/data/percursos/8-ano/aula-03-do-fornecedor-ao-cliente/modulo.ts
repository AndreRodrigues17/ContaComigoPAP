import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 8.º ano — "Do fornecedor ao cliente". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "do-fornecedor-ao-cliente",
    title: "Do fornecedor ao cliente",
    description: "O caminho de um produto até à loja.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-quem-faz-o-que",
        type: "match-pairs",
        title: "Quem faz o quê?",
        instructions: "Liga cada participante ao seu trabalho.",
        config: {
          pairs: [
            { id: "par-produtor", term: "Produtor", definition: "Cultiva ou fabrica o produto" },
            { id: "par-grossista", term: "Grossista", definition: "Compra em grande quantidade e vende às lojas" },
            { id: "par-transportador", term: "Transportador", definition: "Leva os produtos de um lado para o outro" },
            { id: "par-retalhista", term: "Retalhista", definition: "Vende ao público" },
            { id: "par-cliente", term: "Cliente", definition: "Compra para usar ou consumir" },
          ],
        },
      },
      {
        id: "atividade-onde-comprar",
        type: "compare-offers",
        title: "5 kg de laranjas",
        instructions:
          "A família da Dália quer 5 kg de laranjas. Os preços são de exemplo e já incluem a deslocação. Escolhe a opção mais barata.",
        config: {
          productLabel: "5 kg de laranjas",
          offers: [
            { id: "supermercado", label: "Supermercado ao lado de casa: 1,48 € por kg", originalPriceCents: 740, discountPercent: 0 },
            { id: "quinta", label: "Quinta: 1 € por kg, mais 3 € de viagem", originalPriceCents: 800, discountPercent: 0 },
            { id: "mercado", label: "Mercado municipal: 1,20 € por kg, mais 1 € de autocarro", originalPriceCents: 700, discountPercent: 0 },
          ],
          bestOfferId: "mercado",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "O grossista compra batatas a 0,40 € o quilo e vende-as à loja a 0,65 €. Qual é a sua margem por quilo?",
        options: [
          { id: "opt-a", label: "0,25 €" },
          { id: "opt-b", label: "0,40 €" },
          { id: "opt-c", label: "1,05 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "0,65 € − 0,40 € = 0,25 €. Com ela ainda paga o armazém e o transporte.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Uma pastelaria compra farinha a uma moagem. O que é a moagem para a pastelaria?",
        options: [
          { id: "opt-a", label: "Cliente" },
          { id: "opt-b", label: "Concorrente" },
          { id: "opt-c", label: "Fornecedor" },
        ],
        correctOptionId: "opt-c",
        explanation: "Fornecedor é a empresa que vende a outra empresa.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Se o transporte ficar mais caro, o preço na loja pode subir.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Os custos de cada etapa passam para o preço final.",
      },
    ],
  },
  moduloHtml,
);
