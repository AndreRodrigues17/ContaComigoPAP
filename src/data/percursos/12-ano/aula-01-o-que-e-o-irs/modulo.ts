import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 12.º ano — "O que é o IRS". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "o-que-e-o-irs",
    title: "O que é o IRS",
    description: "Quem paga e sobre que rendimentos.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-categoria-e",
        type: "match-pairs",
        title: "Que categoria é esta?",
        instructions: "Liga cada rendimento à sua categoria de IRS.",
        config: {
          pairs: [
            { id: "par-a", term: "Salário de uma funcionária de loja", definition: "Categoria A" },
            { id: "par-b", term: "Recibos verdes de um designer", definition: "Categoria B" },
            { id: "par-e", term: "Juros de um depósito a prazo", definition: "Categoria E" },
            { id: "par-f", term: "Renda de um apartamento que se aluga", definition: "Categoria F" },
            { id: "par-g", term: "Lucro da venda de ações", definition: "Categoria G" },
            { id: "par-h", term: "Pensão de reforma da avó", definition: "Categoria H" },
          ],
        },
      },
      {
        id: "atividade-calcular-o-coletavel",
        type: "match-pairs",
        title: "Do salário ao rendimento coletável",
        instructions: "Todos recebem 14 meses por ano. Para facilitar, usa uma dedução específica de 4500 €. Liga cada pessoa ao rendimento coletável.",
        config: {
          pairs: [
            { id: "par-1000", term: "Ganha 1000 € por mês", definition: "9500 €" },
            { id: "par-1250", term: "Ganha 1250 € por mês", definition: "13 000 €" },
            { id: "par-1500", term: "Ganha 1500 € por mês", definition: "16 500 €" },
            { id: "par-2000", term: "Ganha 2000 € por mês", definition: "23 500 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "O que é o rendimento coletável?",
        options: [
          { id: "opt-a", label: "Tudo o que entra na tua conta" },
          { id: "opt-b", label: "O que sobra depois da dedução específica, e sobre o qual se aplicam as taxas" },
          { id: "opt-c", label: "O dinheiro que as Finanças te devolvem" },
        ],
        correctOptionId: "opt-b",
        explanation: "É por isso que o imposto não é calculado sobre o salário todo.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Qual destes rendimentos não conta para o IRS?",
        options: [
          { id: "opt-a", label: "O subsídio de desemprego" },
          { id: "opt-b", label: "A renda de uma casa" },
          { id: "opt-c", label: "Os recibos verdes" },
        ],
        correctOptionId: "opt-a",
        explanation: "É um apoio social. As rendas são da categoria F e os recibos verdes da B.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "O IRS e os 11% da Segurança Social são o mesmo desconto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Quem ganha o salário mínimo paga a Segurança Social e, em regra, não paga IRS.",
      },
    ],
  },
  moduloHtml,
);
