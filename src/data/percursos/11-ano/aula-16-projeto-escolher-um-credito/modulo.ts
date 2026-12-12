import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 11.º ano — "Projeto: escolher um crédito". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-escolher-um-credito",
    title: "Projeto: escolher um crédito",
    description: "Comparar três propostas reais.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-simular-a-proposta",
        type: "loan-simulator",
        title: "A prestação do Lourenço",
        instructions:
          "Em 48 meses, a uma TAN de 7,5%, cada 1000 € pedidos custam 24,18 € por mês. Calcula a prestação do Lourenço e vê a taxa de esforço com um ordenado de 1100 €.",
        config: {
          loanLabel: "Carro usado, com 8000 € a crédito em 48 meses",
          principalCents: 800000,
          annualRatePercent: 7.5,
          months: 48,
          netMonthlyIncomeCents: 110000,
        },
      },
      {
        id: "atividade-escolher-a-proposta",
        type: "compare-offers",
        title: "Qual custa menos no total?",
        instructions:
          "São três propostas para 8000 €. O valor de cada uma é o MTIC. O Lourenço aguenta qualquer das prestações: escolhe a que lhe custa menos no total.",
        config: {
          productLabel: "Crédito de 8000 €",
          offers: [
            { id: "c", label: "C: 72 meses, TAEG 7,1%, 136,01 € por mês", originalPriceCents: 979272, discountPercent: 0 },
            { id: "a", label: "A: 48 meses, TAEG 7,8%, 193,43 € por mês", originalPriceCents: 928464, discountPercent: 0 },
            { id: "b", label: "B: 48 meses, TAEG 9,3%, comissão de 240 € e seguro", originalPriceCents: 949056, discountPercent: 0 },
          ],
          bestOfferId: "a",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "A proposta C tem a TAEG mais baixa. Porque é que custa mais no total?",
        options: [
          { id: "opt-a", label: "Porque o prazo é mais longo e se pagam juros durante mais tempo" },
          { id: "opt-b", label: "Porque a TAEG está errada" },
          { id: "opt-c", label: "Porque a prestação é mais alta" },
        ],
        correctOptionId: "opt-a",
        explanation: "São 72 meses em vez de 48. Com prazos diferentes, olha também para o MTIC.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Pediste 8000 € e o MTIC é 9284,64 €. Quanto custa o crédito?",
        options: [
          { id: "opt-a", label: "9284,64 €" },
          { id: "opt-b", label: "193,43 €" },
          { id: "opt-c", label: "1284,64 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "É a diferença entre o que pagas ao todo e o que pediste.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Decidir não pedir crédito também pode ser uma boa conclusão do projeto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Se puderes esperar e poupar, não pagas juros nenhuns.",
      },
    ],
  },
  moduloHtml,
);
