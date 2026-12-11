import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 5.º ano — "O orçamento do mês". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "o-orcamento-do-mes",
    title: "O orçamento do mês",
    description: "Receitas menos despesas.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-orcamento-mesada",
        type: "budget-planner",
        title: "O orçamento da mesada",
        instructions:
          "Recebes 20 € de mesada. Distribui-os pelo mês, respeitando os limites. No fim, a soma tem de dar exatamente 20 €. Não te esqueças de pôr uma parte na poupança.",
        config: {
          totalCents: 2000,
          categories: [
            { id: "lanches", label: "Lanches", maxCents: 800 },
            { id: "saidas", label: "Saídas com amigos", maxCents: 600 },
            { id: "material", label: "Material e livros", maxCents: 400 },
            { id: "poupanca", label: "Poupança" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Receitas de 25 € e despesas de 18 €. Qual é o saldo do orçamento?",
        options: [
          { id: "opt-a", label: "7 €" },
          { id: "opt-b", label: "18 €" },
          { id: "opt-c", label: "43 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! 25 € − 18 € = 7 €, que podes poupar.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "O teu orçamento tem saldo negativo. O que deves fazer?",
        options: [
          { id: "opt-a", label: "Cortar algumas despesas" },
          { id: "opt-b", label: "Ignorar e gastar na mesma" },
          { id: "opt-c", label: "Pedir emprestado todos os meses" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Não se pode planear gastar mais do que se recebe.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "É boa ideia pôr a poupança no orçamento logo no início do mês.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! É a regra do \"poupar primeiro\".",
      },
    ],
  },
  moduloHtml,
);
