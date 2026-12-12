import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 11.º ano — "TAN, TAEG e MTIC". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "tan-taeg-e-mtic",
    title: "TAN, TAEG e MTIC",
    description: "Comparar o custo real de um crédito.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-qual-credito",
        type: "compare-offers",
        title: "Três propostas para 5000 €",
        instructions:
          "A Doroteia pede 5000 € em 36 meses. O valor de cada opção é o MTIC. Vê como a TAN mais baixa nem sempre ganha e escolhe a proposta mais barata.",
        config: {
          productLabel: "Crédito de 5000 € em 36 meses",
          offers: [
            { id: "a", label: "TAN 6%, com 100 € de abertura e seguro de 5 € por mês. TAEG 10%", originalPriceCents: 575596, discountPercent: 0 },
            { id: "b", label: "TAN 7%, com 200 € de abertura. TAEG 10,2%", originalPriceCents: 575804, discountPercent: 0 },
            { id: "c", label: "TAN 8%, sem comissões. TAEG 8,3%", originalPriceCents: 564048, discountPercent: 0 },
          ],
          bestOfferId: "c",
        },
      },
      {
        id: "atividade-contas-do-mtic",
        type: "match-pairs",
        title: "Do mês ao total",
        instructions:
          "Um crédito de 2000 € paga-se em 20 prestações de 108 €, com 40 € de comissão de abertura pagos à parte. Liga cada conta ao valor.",
        config: {
          pairs: [
            { id: "par-prestacoes", term: "Soma das prestações", definition: "2160 €" },
            { id: "par-mtic", term: "MTIC", definition: "2200 €" },
            { id: "par-custo", term: "Custo total do crédito", definition: "200 €" },
            { id: "par-juros", term: "Parte do custo que são juros", definition: "160 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Pediste 4000 € e o MTIC é 4620 €. Quanto custou o crédito?",
        options: [
          { id: "opt-a", label: "620 €" },
          { id: "opt-b", label: "4620 €" },
          { id: "opt-c", label: "462 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "4620 € − 4000 € = 620 €.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Dois créditos têm o mesmo montante e o mesmo prazo. Que taxa comparas?",
        options: [
          { id: "opt-a", label: "A TAN" },
          { id: "opt-b", label: "A TAEG" },
          { id: "opt-c", label: "A do anúncio, em letras grandes" },
        ],
        correctOptionId: "opt-b",
        explanation: "É a única que junta os juros e todos os outros custos obrigatórios.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "O crédito com a TAN mais baixa pode ser o mais caro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Basta ter comissões ou seguros que a TAN não mostra.",
      },
    ],
  },
  moduloHtml,
);
