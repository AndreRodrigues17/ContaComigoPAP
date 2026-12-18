import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 9.º ano — "Fatura com NIF". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "fatura-com-nif",
    title: "Fatura com NIF",
    description: "e-Fatura, deduções e economia paralela.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-categoria-da-fatura",
        type: "classify",
        title: "Em que categoria fica a fatura?",
        instructions: "Ajuda a família da Ivone a arrumar as faturas no e-Fatura.",
        config: {
          categories: [
            { id: "saude", label: "Saúde" },
            { id: "educacao", label: "Educação" },
            { id: "gerais", label: "Despesas gerais" },
          ],
          items: [
            { id: "item-dentista", label: "Consulta no dentista", correctCategoryId: "saude" },
            { id: "item-manuais", label: "Manuais escolares", correctCategoryId: "educacao" },
            { id: "item-supermercado", label: "Compras no supermercado", correctCategoryId: "gerais" },
            { id: "item-propinas", label: "Propinas da universidade", correctCategoryId: "educacao" },
            { id: "item-receita", label: "Medicamentos com receita médica", correctCategoryId: "saude" },
            { id: "item-roupa", label: "Roupa", correctCategoryId: "gerais" },
          ],
        },
      },
      {
        id: "atividade-quanto-deduz",
        type: "match-pairs",
        title: "Quanto desconta no IRS?",
        instructions:
          "Usa 15% na saúde, 30% na educação e 35% nas despesas gerais, sem passar o limite de 250 € nestas últimas. Liga cada despesa à dedução.",
        config: {
          pairs: [
            { id: "par-saude", term: "400 € em saúde", definition: "60 €" },
            { id: "par-educacao", term: "500 € em educação", definition: "150 €" },
            { id: "par-gerais", term: "600 € em despesas gerais", definition: "210 €" },
            { id: "par-limite", term: "2000 € em despesas gerais de um adulto", definition: "250 €, porque há um limite" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Uma família gastou 700 € em educação, com NIF. A dedução é de 30%. Quanto baixa no IRS?",
        options: [
          { id: "opt-a", label: "210 €" },
          { id: "opt-b", label: "300 €" },
          { id: "opt-c", label: "700 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "700 × 0,30 = 210 €, abaixo do limite de 800 €.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "Onde se confirmam as faturas pedidas com NIF?",
        options: [
          { id: "opt-a", label: "No extrato bancário" },
          { id: "opt-b", label: "No Portal do Consumidor" },
          { id: "opt-c", label: "No e-Fatura" },
        ],
        correctOptionId: "opt-c",
        explanation: "É o site das Finanças onde aparecem as faturas com o teu NIF.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "Um desconto por não pedires fatura é bom para toda a gente.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Perdes a prova para a garantia, e o imposto não chega aos serviços públicos.",
      },
    ],
  },
  moduloHtml,
);
