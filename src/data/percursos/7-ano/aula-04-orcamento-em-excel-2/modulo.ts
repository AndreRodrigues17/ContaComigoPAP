import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 7.º ano — "Orçamento em Excel (2)". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "orcamento-em-excel-2",
    title: "Orçamento em Excel (2)",
    description: "Fórmulas, saldo e gráfico.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-formula",
        type: "match-pairs",
        title: "Que fórmula uso?",
        instructions:
          "Usa a tabela da aula: receitas em B2 e B3 (total em B4) e despesas de B7 a B9 (total em B10). Liga cada pergunta à fórmula certa.",
        config: {
          pairs: [
            { id: "par-receitas", term: "Quanto recebo ao todo?", definition: "=SOMA(B2:B3)" },
            { id: "par-despesas", term: "Quanto gasto ao todo?", definition: "=SOMA(B7:B9)" },
            { id: "par-saldo", term: "Quanto sobra?", definition: "=B4-B10" },
            { id: "par-peso", term: "Que parte das despesas são os lanches (B7)?", definition: "=B7/B10" },
          ],
        },
      },
      {
        id: "atividade-saldo-da-tabela",
        type: "balance",
        title: "Confere o saldo",
        instructions:
          "Em novembro, os valores da tabela mudaram. Classifica cada linha e calcula o saldo que deve aparecer na célula B12.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "linha-mesada", label: "Mesada", amountCents: 3000, correctType: "receita" },
            { id: "linha-livros", label: "Venda de livros usados", amountCents: 1500, correctType: "receita" },
            { id: "linha-lanches", label: "Lanches", amountCents: 1400, correctType: "despesa" },
            { id: "linha-cinema", label: "Cinema", amountCents: 700, correctType: "despesa" },
            { id: "linha-telemovel", label: "Telemóvel", amountCents: 1000, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Porque é melhor escrever =B4-B10 do que =40-29?",
        options: [
          { id: "opt-a", label: "Porque o Excel não aceita números" },
          { id: "opt-b", label: "Porque o resultado é sempre maior" },
          { id: "opt-c", label: "Porque o saldo se atualiza quando os valores mudam" },
        ],
        correctOptionId: "opt-c",
        explanation: "Com os nomes das células, o Excel volta a fazer a conta sozinho.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "As despesas somam 50 € e os lanches são 20 €. Que percentagem das despesas são os lanches?",
        options: [
          { id: "opt-a", label: "20%" },
          { id: "opt-b", label: "30%" },
          { id: "opt-c", label: "40%" },
        ],
        correctOptionId: "opt-c",
        explanation: "20 a dividir por 50 dá 0,40, ou seja, 40%.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "Um saldo negativo quer dizer que se gasta mais do que se recebe.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Nesse caso é preciso baixar despesas ou aumentar receitas.",
      },
    ],
  },
  moduloHtml,
);
