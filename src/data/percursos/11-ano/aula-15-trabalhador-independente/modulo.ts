import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 11.º ano — "Trabalhador independente". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "trabalhador-independente",
    title: "Trabalhador independente",
    description: "Recibos verdes e contribuições.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-contas-do-rafael",
        type: "match-pairs",
        title: "As contas do Rafael",
        instructions:
          "O Rafael faturou 2000 € em serviços este mês, sem contar com o IVA. Há retenção de IRS de 23%. Liga cada conta ao valor.",
        config: {
          pairs: [
            { id: "par-retencao", term: "Retenção de IRS", definition: "460 €" },
            { id: "par-base", term: "Parte que conta para a Segurança Social (70%)", definition: "1400 €" },
            { id: "par-contribuicao", term: "Contribuição para a Segurança Social (21,4%)", definition: "299,60 €" },
            { id: "par-sobra", term: "O que sobra depois das duas", definition: "1240,40 €" },
          ],
        },
      },
      {
        id: "atividade-teu-ou-do-estado",
        type: "classify",
        title: "É teu ou tens de o entregar?",
        instructions: "A Ema recebeu um pagamento. Diz o que pode usar e o que tem de pôr de lado.",
        config: {
          categories: [
            { id: "usar", label: "Pode usar" },
            { id: "guardar", label: "Tem de guardar" },
          ],
          items: [
            { id: "item-iva", label: "Os 23% de IVA que cobrou ao cliente", correctCategoryId: "guardar" },
            { id: "item-ss", label: "O valor da próxima contribuição para a Segurança Social", correctCategoryId: "guardar" },
            { id: "item-resto", label: "O que sobra depois de impostos e contribuições", correctCategoryId: "usar" },
            { id: "item-reembolso", label: "O reembolso de IRS que chegou em julho", correctCategoryId: "usar" },
            { id: "item-ferias", label: "A parte que calculou para as semanas sem trabalho", correctCategoryId: "guardar" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Faturas 1000 € em serviços. Sobre que valor se calculam os 21,4% da Segurança Social?",
        options: [
          { id: "opt-a", label: "1000 €" },
          { id: "opt-b", label: "214 €" },
          { id: "opt-c", label: "700 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "Nos serviços conta 70%. Depois, 700 × 0,214 = 149,80 €.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "O que é a retenção na fonte?",
        options: [
          { id: "opt-a", label: "Uma multa por passar recibos verdes" },
          { id: "opt-b", label: "Um adiantamento do IRS, que se acerta no ano seguinte" },
          { id: "opt-c", label: "A comissão do banco" },
        ],
        correctOptionId: "opt-b",
        explanation: "Se adiantaste mais do que devias, recebes a diferença.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "O IVA que cobras ao cliente faz parte do teu lucro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. É dinheiro do Estado que só passa pelas tuas mãos.",
      },
    ],
  },
  moduloHtml,
);
