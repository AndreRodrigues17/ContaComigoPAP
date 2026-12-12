import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 10.º ano — "Descoberto bancário". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "descoberto-bancario",
    title: "Descoberto bancário",
    description: "Ficar com saldo negativo e quanto custa.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-juros-por-dia",
        type: "match-pairs",
        title: "Quanto custa o sinal de menos?",
        instructions:
          "Com uma taxa de 18% ao ano, um descoberto de 365 € custa 0,18 € por dia. Usa esse valor e liga cada caso ao juro.",
        config: {
          pairs: [
            { id: "par-10", term: "365 € durante 10 dias", definition: "1,80 €" },
            { id: "par-30", term: "365 € durante 30 dias", definition: "5,40 €" },
            { id: "par-dobro", term: "730 € durante 10 dias", definition: "3,60 €" },
            { id: "par-ano", term: "365 € durante o ano inteiro", definition: "65,70 €" },
          ],
        },
      },
      {
        id: "atividade-evita-ou-provoca",
        type: "classify",
        title: "Evita ou provoca?",
        instructions: "Diz se cada hábito ajuda a evitar o descoberto ou se o provoca.",
        config: {
          categories: [
            { id: "evita", label: "Ajuda a evitar" },
            { id: "provoca", label: "Pode provocar" },
          ],
          items: [
            { id: "item-alerta", label: "Ativar um alerta de saldo baixo", correctCategoryId: "evita" },
            { id: "item-datas", label: "Ter débitos marcados para antes do dia do salário", correctCategoryId: "provoca" },
            { id: "item-almofada", label: "Deixar sempre 50 € na conta", correctCategoryId: "evita" },
            { id: "item-limite", label: "Contar com o limite do descoberto como se fosse salário", correctCategoryId: "provoca" },
            { id: "item-subscricoes", label: "Esquecer a renovação anual de uma subscrição", correctCategoryId: "provoca" },
            { id: "item-ver", label: "Ver os débitos da semana antes de gastar", correctCategoryId: "evita" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Tens 60 € na conta e o banco paga um débito de 95 €. Com que saldo ficas?",
        options: [
          { id: "opt-a", label: "−35 €" },
          { id: "opt-b", label: "35 €" },
          { id: "opt-c", label: "0 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "60 € − 95 € = −35 €. São 35 € emprestados pelo banco.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Qual é a diferença entre facilidade de descoberto e ultrapassagem de crédito?",
        options: [
          { id: "opt-a", label: "A facilidade não paga juros" },
          { id: "opt-b", label: "A facilidade está combinada com o banco e a ultrapassagem não" },
          { id: "opt-c", label: "A ultrapassagem só existe nos cartões" },
        ],
        correctOptionId: "opt-b",
        explanation: "Na facilidade há um contrato com limite e taxa. As duas pagam juros.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "O limite do descoberto faz parte do teu rendimento.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. É dinheiro emprestado, que sai do teu próximo salário com juros.",
      },
    ],
  },
  moduloHtml,
);
