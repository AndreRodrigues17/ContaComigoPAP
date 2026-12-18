import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 9.º ano — "Fugir aos impostos". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "fugir-aos-impostos",
    title: "Fugir aos impostos",
    description: "Quem perde com a economia paralela.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-legal-ou-fraude",
        type: "classify",
        title: "Legal ou economia paralela?",
        instructions: "Decide se cada pessoa está a cumprir a lei ou a esconder dinheiro.",
        config: {
          categories: [
            { id: "legal", label: "Legal" },
            { id: "paralela", label: "Economia paralela" },
          ],
          items: [
            { id: "item-nif", label: "Pedir fatura com NIF para descontar no IRS", correctCategoryId: "legal" },
            { id: "item-sem-fatura", label: "Arranjar carros sem passar fatura", correctCategoryId: "paralela" },
            { id: "item-por-fora", label: "Pagar metade do salário em dinheiro, sem recibo", correctCategoryId: "paralela" },
            { id: "item-deducao", label: "Usar as deduções de saúde no IRS", correctCategoryId: "legal" },
            { id: "item-renda", label: "Arrendar um quarto e não declarar a renda", correctCategoryId: "paralela" },
            { id: "item-recibo", label: "Dar explicações e passar recibo", correctCategoryId: "legal" },
          ],
        },
      },
      {
        id: "atividade-conta-da-obra",
        type: "match-pairs",
        title: "Quanto falta e a quem?",
        instructions:
          "Um pintor fez um trabalho de 800 € sem fatura. O IVA seria de 23%. A cliente ficou sem garantia e pagou 300 € para corrigir a pintura. Liga cada pergunta ao valor.",
        config: {
          pairs: [
            { id: "par-iva", term: "IVA que não chegou ao Estado", definition: "184 €" },
            { id: "par-com-fatura", term: "Preço com fatura", definition: "984 €" },
            { id: "par-sem-fatura", term: "Total que a cliente acabou por pagar", definition: "1100 €" },
            { id: "par-diferenca", term: "O que a cliente perdeu por não pedir fatura", definition: "116 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Quem trabalha sem descontos para a Segurança Social arrisca-se a quê?",
        options: [
          { id: "opt-a", label: "A pagar mais IVA" },
          { id: "opt-b", label: "A ficar sem subsídio de desemprego" },
          { id: "opt-c", label: "A perder a conta bancária" },
        ],
        correctOptionId: "opt-b",
        explanation: "O subsídio, as baixas e a reforma dependem dos descontos feitos.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Um café vendeu 2000 € (sem IVA) e não passou faturas. Com IVA de 13%, quanto faltou entregar?",
        options: [
          { id: "opt-a", label: "13 €" },
          { id: "opt-b", label: "130 €" },
          { id: "opt-c", label: "260 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "2000 × 0,13 = 260 €.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Usar as deduções do IRS é uma forma de fugir aos impostos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. As deduções estão na lei. Fugir é esconder vendas ou rendimentos.",
      },
    ],
  },
  moduloHtml,
);
