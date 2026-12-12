import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 12.º ano — "Deduções à coleta". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "deducoes-a-coleta",
    title: "Deduções à coleta",
    description: "Saúde, educação, casa e despesas gerais.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-quanto-deduz",
        type: "match-pairs",
        title: "Quanto se deduz?",
        instructions:
          "Usa as regras de 2026: saúde 15% (até 1000 €), educação 30% (até 800 €), rendas 15% (até 900 €) e despesas gerais 35% (até 250 €). Atenção aos limites.",
        config: {
          pairs: [
            { id: "par-saude", term: "400 € em consultas e óculos com receita", definition: "60 €" },
            { id: "par-educacao", term: "1000 € em propinas", definition: "300 €" },
            { id: "par-gerais", term: "2000 € em supermercado e roupa", definition: "250 €" },
            { id: "par-renda", term: "7200 € em rendas", definition: "900 €" },
          ],
        },
      },
      {
        id: "atividade-em-que-categoria",
        type: "classify",
        title: "Em que categoria vai a fatura?",
        instructions: "Estas faturas estão pendentes no e-Fatura da Olívia. Arruma-as na categoria certa.",
        config: {
          categories: [
            { id: "saude", label: "Saúde" },
            { id: "educacao", label: "Educação" },
            { id: "gerais", label: "Despesas gerais" },
            { id: "iva", label: "IVA da fatura" },
          ],
          items: [
            { id: "item-dentista", label: "Consulta no dentista", correctCategoryId: "saude" },
            { id: "item-luz", label: "Fatura da luz", correctCategoryId: "gerais" },
            { id: "item-manual", label: "Manuais escolares", correctCategoryId: "educacao" },
            { id: "item-restaurante", label: "Jantar num restaurante", correctCategoryId: "iva" },
            { id: "item-casaco", label: "Casaco de inverno", correctCategoryId: "gerais" },
            { id: "item-oficina", label: "Arranjo do carro na oficina", correctCategoryId: "iva" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "A coleta é 900 € e as deduções somam 250 €. Quanto é o imposto?",
        options: [
          { id: "opt-a", label: "1150 €" },
          { id: "opt-b", label: "900 €" },
          { id: "opt-c", label: "650 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "As deduções à coleta descontam diretamente: 900 − 250 = 650 €.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "Um amigo quer comprar uns óculos de 200 € de que não precisa, \"para deduzir no IRS\". O que lhe dizes?",
        options: [
          { id: "opt-a", label: "Boa ideia, ganhas 200 €" },
          { id: "opt-b", label: "Deduzes 30 €, no máximo, e ficas sem 170 €" },
          { id: "opt-c", label: "Compra dois pares" },
        ],
        correctOptionId: "opt-b",
        explanation: "15% de 200 € são 30 €. Deduzir só compensa no que já ias comprar.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "Se as deduções forem maiores do que a coleta, o Estado paga-te a diferença.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O imposto pode chegar a zero, mas não passa disso. Só te devolvem o que adiantaste.",
      },
    ],
  },
  moduloHtml,
);
