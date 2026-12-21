import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 12.º ano — "Subsídios de férias e de Natal". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "subsidios-de-ferias-e-de-natal",
    title: "Subsídios de férias e de Natal",
    description: "14 meses de salário e duodécimos.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-contas-dos-subsidios",
        type: "match-pairs",
        title: "Quanto recebem?",
        instructions: "Calcula cada valor bruto e liga-o ao resultado.",
        config: {
          pairs: [
            { id: "par-natal", term: "Salário de 1000 €, entrou a 1 de julho: subsídio de Natal", definition: "500 €" },
            { id: "par-tres", term: "Salário de 1200 €, trabalhou 3 meses: subsídio de Natal", definition: "300 €" },
            { id: "par-duodecimo", term: "Salário de 1080 €: um subsídio em duodécimos, por mês", definition: "90 €" },
            { id: "par-ano", term: "Salário de 1100 €: total do ano, com 14 meses", definition: "15 400 €" },
          ],
        },
      },
      {
        id: "atividade-inteiro-ou-duodecimos",
        type: "classify",
        title: "Por inteiro ou em duodécimos?",
        instructions: "Diz de que forma de pagamento fala cada frase.",
        config: {
          categories: [
            { id: "inteiro", label: "Por inteiro" },
            { id: "duodecimos", label: "Em duodécimos" },
            { id: "ambos", label: "Nas duas" },
          ],
          items: [
            { id: "item-mes", label: "Recebo um bocadinho todos os meses", correctCategoryId: "duodecimos" },
            { id: "item-dezembro", label: "Em dezembro entra o subsídio de Natal todo de uma vez", correctCategoryId: "inteiro" },
            { id: "item-total", label: "O total bruto do ano são 14 salários", correctCategoryId: "ambos" },
            { id: "item-acordo", label: "Precisa de um acordo escrito com a empresa", correctCategoryId: "duodecimos" },
            { id: "item-descontos", label: "Há descontos de Segurança Social e IRS", correctCategoryId: "ambos" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "Emprego A: 1100 € × 14. Emprego B: 1250 € × 12, com tudo incluído. Qual paga mais por ano?",
        options: [
          { id: "opt-a", label: "O B, porque 1250 é mais do que 1100" },
          { id: "opt-b", label: "O A, por 400 €" },
          { id: "opt-c", label: "Pagam o mesmo" },
        ],
        correctOptionId: "opt-b",
        explanation: "A: 15 400 €. B: 15 000 €. Compara sempre o ano inteiro.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "O que muda quando recebes os subsídios em duodécimos?",
        options: [
          { id: "opt-a", label: "Recebes mais no total" },
          { id: "opt-b", label: "Deixas de pagar IRS sobre eles" },
          { id: "opt-c", label: "Recebes o mesmo, dividido pelos meses" },
        ],
        correctOptionId: "opt-c",
        explanation: "A escolha é sobre quando recebes, e não sobre quanto.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "O subsídio de Natal deve ser pago até 15 de dezembro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. É o prazo que está na lei.",
      },
    ],
  },
  moduloHtml,
);
