import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 10.º ano — "Sair de casa". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "sair-de-casa",
    title: "Sair de casa",
    description: "Quanto custa viver sozinho.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-mes-do-norberto",
        type: "balance",
        title: "O primeiro mês do Norberto",
        instructions:
          "O Norberto vive numa casa partilhada. Diz se cada valor entra ou sai e calcula quanto lhe sobra no fim do mês.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-salario", label: "Salário líquido", amountCents: 95000, correctType: "receita" },
            { id: "mov-renda", label: "Renda do quarto", amountCents: 35000, correctType: "despesa" },
            { id: "mov-contas", label: "A parte dele nas contas da casa", amountCents: 6000, correctType: "despesa" },
            { id: "mov-comida", label: "Alimentação", amountCents: 23000, correctType: "despesa" },
            { id: "mov-passe", label: "Passe e telemóvel", amountCents: 5500, correctType: "despesa" },
            { id: "mov-explicacoes", label: "Explicações que deu ao sábado", amountCents: 8000, correctType: "receita" },
            { id: "mov-outros", label: "Higiene, roupa e saídas", amountCents: 11000, correctType: "despesa" },
          ],
        },
      },
      {
        id: "atividade-uma-vez-ou-todos-os-meses",
        type: "classify",
        title: "Uma vez ou todos os meses?",
        instructions: "Separa os custos de entrada das despesas que voltam todos os meses.",
        config: {
          categories: [
            { id: "entrada", label: "Custo de entrada" },
            { id: "mensal", label: "Todos os meses" },
          ],
          items: [
            { id: "item-caucao", label: "Caução", correctCategoryId: "entrada" },
            { id: "item-internet", label: "Internet", correctCategoryId: "mensal" },
            { id: "item-frigorifico", label: "Frigorífico", correctCategoryId: "entrada" },
            { id: "item-supermercado", label: "Supermercado", correctCategoryId: "mensal" },
            { id: "item-carrinha", label: "Carrinha das mudanças", correctCategoryId: "entrada" },
            { id: "item-luz", label: "Eletricidade", correctCategoryId: "mensal" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Ganhas 1050 € líquidos. Pela regra do terço, qual é o máximo para a casa?",
        options: [
          { id: "opt-a", label: "525 €" },
          { id: "opt-b", label: "350 €" },
          { id: "opt-c", label: "700 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "1050 a dividir por 3 dá 350 €.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Para entrar num quarto pedem um mês de renda e uma caução igual. A renda é 380 € e gastas 150 € em móveis. De quanto precisas?",
        options: [
          { id: "opt-a", label: "910 €" },
          { id: "opt-b", label: "530 €" },
          { id: "opt-c", label: "760 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "380 € + 380 € + 150 € = 910 €.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Se a renda cabe no salário, já se pode sair de casa descansado.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Faltam as contas, a comida, os transportes e os custos de entrada.",
      },
    ],
  },
  moduloHtml,
);
