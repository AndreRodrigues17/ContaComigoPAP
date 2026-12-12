import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 7 do 8.º ano — "Ler um contrato". Texto em `modulo.html`. */
export const aula7: Module = buildModule(
  {
    id: "ler-um-contrato",
    title: "Ler um contrato",
    description: "Preço total, duração e fidelização.",
    order: 7,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-partes-do-contrato",
        type: "match-pairs",
        title: "O que diz esta frase?",
        instructions: "Liga cada frase do contrato ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-fidelizacao", term: "\"O cliente obriga-se a um período mínimo de 24 meses\"", definition: "Há fidelização" },
            { id: "par-renovacao", term: "\"Renova-se por igual período, salvo aviso em contrário\"", definition: "Continua sozinho se não cancelares" },
            { id: "par-aviso", term: "\"O cancelamento exige aviso prévio de 30 dias\"", definition: "Tens de avisar um mês antes" },
            { id: "par-teste", term: "\"Após o período experimental, serão cobrados 8 € por mês\"", definition: "É grátis só no início" },
          ],
        },
      },
      {
        id: "atividade-custo-total",
        type: "compare-offers",
        title: "Quanto custa em 24 meses?",
        instructions:
          "Três formas de ter o mesmo telemóvel e tarifário (valores de exemplo). O preço é o total de 24 meses. Escolhe a mais barata.",
        config: {
          productLabel: "Telemóvel e tarifário durante 24 meses",
          offers: [
            { id: "fidelizado", label: "Fidelização de 24 meses: 25 € por mês, telemóvel grátis", originalPriceCents: 60000, discountPercent: 0 },
            { id: "doze-meses", label: "Fidelização de 12 meses: 20 € por mês, telemóvel a 150 €", originalPriceCents: 63000, discountPercent: 0 },
            { id: "livre", label: "Sem fidelização: 15 € por mês, telemóvel a 200 €", originalPriceCents: 56000, discountPercent: 0 },
          ],
          bestOfferId: "livre",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-7-1",
        type: "multiple-choice",
        prompt: "Um contrato custa 18 € por mês, com 12 meses de fidelização e 20 € de inscrição. Quanto pagas no mínimo?",
        options: [
          { id: "opt-a", label: "38 €" },
          { id: "opt-b", label: "216 €" },
          { id: "opt-c", label: "236 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "18 € × 12 = 216 €, e 216 € + 20 € = 236 €.",
      },
      {
        id: "pergunta-7-2",
        type: "multiple-choice",
        prompt: "O que é a fidelização?",
        options: [
          { id: "opt-a", label: "Um desconto para clientes antigos" },
          { id: "opt-b", label: "O tempo mínimo que prometes ficar no contrato" },
          { id: "opt-c", label: "Um cartão de pontos" },
        ],
        correctOptionId: "opt-b",
        explanation: "Se saíres antes desse tempo, podes ter de pagar uma quantia.",
      },
      {
        id: "pergunta-7-3",
        type: "true-false",
        prompt: "Nas telecomunicações, um contrato pode obrigar-te a ficar 3 anos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O máximo é 24 meses, ou seja, 2 anos.",
      },
    ],
  },
  moduloHtml,
);
