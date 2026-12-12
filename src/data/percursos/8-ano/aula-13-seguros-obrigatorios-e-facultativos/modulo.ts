import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 8.º ano — "Seguros obrigatórios e facultativos". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "seguros-obrigatorios-e-facultativos",
    title: "Seguros obrigatórios e facultativos",
    description: "O seguro do carro e a franquia.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-obrigatorio-ou-nao",
        type: "classify",
        title: "Obrigatório ou facultativo?",
        instructions: "Diz se a lei obriga a ter cada seguro.",
        config: {
          categories: [
            { id: "obrigatorio", label: "Obrigatório" },
            { id: "facultativo", label: "Facultativo" },
          ],
          items: [
            { id: "item-carro", label: "Responsabilidade civil de um carro", correctCategoryId: "obrigatorio" },
            { id: "item-viagem", label: "Seguro de viagem", correctCategoryId: "facultativo" },
            { id: "item-trabalho", label: "Acidentes de trabalho numa empresa", correctCategoryId: "obrigatorio" },
            { id: "item-telemovel", label: "Seguro do telemóvel", correctCategoryId: "facultativo" },
            { id: "item-incendio", label: "Incêndio num prédio em condomínio", correctCategoryId: "obrigatorio" },
            { id: "item-danos", label: "Danos próprios do carro", correctCategoryId: "facultativo" },
          ],
        },
      },
      {
        id: "atividade-ano-com-acidente",
        type: "compare-offers",
        title: "Um ano com um acidente",
        instructions:
          "A Berta causou um acidente e o arranjo do carro dela custa 900 €. O preço mostrado junta o prémio do ano e o que ela paga do arranjo (valores de exemplo). Que seguro lhe teria saído mais barato?",
        config: {
          productLabel: "Seguro do carro (prémio + parte do arranjo)",
          offers: [
            { id: "terceiros", label: "Só o obrigatório: prémio de 150 €, arranjo todo por conta dela", originalPriceCents: 105000, discountPercent: 0 },
            { id: "com-franquia", label: "Danos próprios: prémio de 220 €, franquia de 250 €", originalPriceCents: 47000, discountPercent: 0 },
            { id: "sem-franquia", label: "Danos próprios: prémio de 300 €, sem franquia", originalPriceCents: 30000, discountPercent: 0 },
          ],
          bestOfferId: "sem-franquia",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Um arranjo custa 1200 € e a franquia é 300 €. Quanto paga a seguradora?",
        options: [
          { id: "opt-a", label: "300 €" },
          { id: "opt-b", label: "900 €" },
          { id: "opt-c", label: "1500 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "1200 € − 300 € = 900 €. Os 300 € da franquia são pagos pelo cliente.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "O que paga o seguro obrigatório do carro?",
        options: [
          { id: "opt-a", label: "Os danos que o condutor causa a outras pessoas" },
          { id: "opt-b", label: "O combustível" },
          { id: "opt-c", label: "Sempre o arranjo do próprio carro" },
        ],
        correctOptionId: "opt-a",
        explanation: "Chama-se responsabilidade civil. Para o próprio carro são precisos os danos próprios.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Se o estrago for menor do que a franquia, a seguradora não paga nada.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Até ao valor da franquia, paga sempre o cliente.",
      },
    ],
  },
  moduloHtml,
);
