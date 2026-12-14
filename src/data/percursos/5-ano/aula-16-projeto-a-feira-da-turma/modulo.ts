import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 5.º ano — "Projeto: a feira da turma". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-a-feira-da-turma",
    title: "Projeto: a feira da turma",
    description: "Fazer, pôr preço e vender.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-materiais-da-feira",
        type: "budget-planner",
        title: "O orçamento dos materiais",
        instructions:
          "A turma tem 25 € para materiais. Distribui-os pelos produtos da feira, respeitando os limites. No fim, a soma tem de dar exatamente 25 €.",
        config: {
          totalCents: 2500,
          categories: [
            { id: "pulseiras", label: "Missangas para pulseiras", maxCents: 1000 },
            { id: "marcadores", label: "Cartolina para marcadores", maxCents: 600 },
            { id: "bolachas", label: "Ingredientes para bolachas", maxCents: 1200 },
            { id: "cartazes", label: "Cartazes da banca", maxCents: 300 },
          ],
        },
      },
      {
        id: "atividade-lucro-por-produto",
        type: "match-pairs",
        title: "O lucro de cada produto",
        instructions: "Liga cada produto ao lucro que dá (preço de venda menos custo).",
        config: {
          pairs: [
            { id: "par-marcador", term: "Marcador: custa 0,30 €, vende-se a 1 €", definition: "Lucro de 0,70 €" },
            { id: "par-pulseira", term: "Pulseira: custa 0,80 €, vende-se a 2 €", definition: "Lucro de 1,20 €" },
            { id: "par-bolachas", term: "Saco de bolachas: custa 0,50 €, vende-se a 1,50 €", definition: "Lucro de 1 €" },
            { id: "par-postal", term: "Postal: custa 0,40 €, vende-se a 0,90 €", definition: "Lucro de 0,50 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "A feira vendeu 85 € e gastou 25 € em materiais. Qual foi o lucro?",
        options: [
          { id: "opt-a", label: "25 €" },
          { id: "opt-b", label: "60 €" },
          { id: "opt-c", label: "110 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 85 € − 25 € = 60 €.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Ninguém compra as bolachas a 3 €. O que pode a turma fazer?",
        options: [
          { id: "opt-a", label: "Baixar o preço, sem ficar abaixo do custo" },
          { id: "opt-b", label: "Subir o preço" },
          { id: "opt-c", label: "Deitar as bolachas fora" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! O preço tem de ser um que os clientes aceitem e que continue a dar lucro.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Para haver lucro, o preço de venda tem de ser maior do que o custo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Se for igual ou menor, não se ganha nada ou perde-se dinheiro.",
      },
    ],
  },
  moduloHtml,
);
