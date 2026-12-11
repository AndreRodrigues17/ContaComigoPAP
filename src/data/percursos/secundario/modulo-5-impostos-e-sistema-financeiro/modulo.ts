import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 5 do Ensino Secundário — "Impostos e sistema financeiro".
 * Nova atividade "tax-calculator" (IVA + IRS por escalões fictícios) e
 * atividade "classify" (reutilizada) para "Imposto direto" / "Imposto
 * indireto".
 */
export const modulo5: Module = buildModule(
  {
    id: "impostos-e-sistema-financeiro",
    title: "Impostos e sistema financeiro",
    description: "IRS, IVA, Segurança Social, escalões e taxa marginal, e o papel de bancos e Banco Central.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-iva-irs",
        type: "tax-calculator",
        title: "Calcular IVA e IRS",
        instructions: "Calcula o IVA de uma compra e o IRS de um rendimento anual, usando escalões fictícios.",
        config: {
          vat: {
            productLabel: "Livro",
            priceWithoutVatCents: 5000,
            vatRatePercent: 23,
          },
          irs: {
            incomeLabel: "Rendimento anual do Vasco",
            incomeCents: 1800000,
            brackets: [
              { upToCents: 1000000, ratePercent: 13 },
              { upToCents: 2000000, ratePercent: 21 },
              { upToCents: 3500000, ratePercent: 28 },
              { upToCents: null, ratePercent: 35 },
            ],
          },
        },
      },
      {
        id: "atividade-impostos-diretos-indiretos",
        type: "classify",
        title: "Imposto direto ou indireto?",
        instructions: "Classifica cada exemplo como \"Imposto direto\" ou \"Imposto indireto\".",
        config: {
          categories: [
            { id: "direto", label: "Imposto direto" },
            { id: "indireto", label: "Imposto indireto" },
          ],
          items: [
            { id: "sit-irs", label: "IRS sobre o rendimento de um trabalhador", correctCategoryId: "direto" },
            { id: "sit-iva", label: "IVA incluído no preço de uma roupa nova", correctCategoryId: "indireto" },
            {
              id: "sit-imt",
              label: "Imposto pago ao comprar uma casa, sobre o valor do imóvel",
              correctCategoryId: "direto",
            },
            {
              id: "sit-iva-restaurante",
              label: "IVA incluído na conta de um restaurante",
              correctCategoryId: "indireto",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Qual é a diferença entre imposto direto e indireto?",
        options: [
          { id: "opt-a", label: "O direto incide sobre rendimento/património; o indireto sobre o consumo" },
          { id: "opt-b", label: "São exatamente a mesma coisa" },
          { id: "opt-c", label: "O indireto só existe para empresas" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O IRS é um exemplo de imposto direto; o IVA é um exemplo de imposto indireto.",
      },
      {
        id: "pergunta-5-2",
        type: "true-false",
        prompt: "No IRS por escalões, ganhar mais faz com que se pague a taxa mais alta sobre todo o rendimento, incluindo o que já estava nos escalões anteriores.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! Só a parte do rendimento dentro de cada escalão paga a taxa desse escalão — é a taxa marginal.",
      },
      {
        id: "pergunta-5-3",
        type: "multiple-choice",
        prompt: "O que faz, entre outras funções, o Banco Central?",
        options: [
          { id: "opt-a", label: "Define taxas de juro de referência que influenciam os bancos comerciais" },
          { id: "opt-b", label: "Vende produtos diretamente aos consumidores" },
          { id: "opt-c", label: "Cobra impostos diretamente às famílias" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! Uma das funções do Banco Central é definir taxas de juro de referência.",
      },
    ],
  },
  moduloHtml,
);
