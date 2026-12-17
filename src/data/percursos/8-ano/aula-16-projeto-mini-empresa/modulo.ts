import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 8.º ano — "Projeto: mini-empresa". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-mini-empresa",
    title: "Projeto: mini-empresa",
    description: "Da ideia ao ponto de equilíbrio.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-numeros-do-plano",
        type: "match-pairs",
        title: "Os números do plano",
        instructions:
          "Um grupo vende canecas personalizadas a 9 €. Cada uma custa 4 € em materiais e o grupo gasta 100 € numa prensa alugada e em cartazes. Liga cada conta ao resultado.",
        config: {
          pairs: [
            { id: "par-variavel", term: "Custo variável de cada caneca", definition: "4 €" },
            { id: "par-margem", term: "Margem de cada caneca", definition: "5 €" },
            { id: "par-fixos", term: "Custos fixos", definition: "100 €" },
            { id: "par-equilibrio", term: "Ponto de equilíbrio", definition: "20 canecas" },
            { id: "par-lucro", term: "Lucro se venderem 30 canecas", definition: "50 €" },
          ],
        },
      },
      {
        id: "atividade-resultado-da-feira",
        type: "balance",
        title: "As contas dos sacos de pano",
        instructions:
          "O 8.º C vendeu 50 sacos a 7,50 €. Diz se cada valor entra ou sai e calcula o resultado final da mini-empresa.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-vendas", label: "Venda de 50 sacos", amountCents: 37500, correctType: "receita" },
            { id: "mov-materiais", label: "Pano e tinta para 50 sacos", amountCents: 15000, correctType: "despesa" },
            { id: "mov-banca", label: "Aluguer da banca", amountCents: 6000, correctType: "despesa" },
            { id: "mov-cartazes", label: "Cartazes", amountCents: 3000, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "Os custos fixos são 60 €. Cada produto vende-se a 5 € e custa 2 € a fazer. Qual é o ponto de equilíbrio?",
        options: [
          { id: "opt-a", label: "12 unidades" },
          { id: "opt-b", label: "20 unidades" },
          { id: "opt-c", label: "30 unidades" },
        ],
        correctOptionId: "opt-b",
        explanation: "A margem é 5 € − 2 € = 3 €, e 60 a dividir por 3 dá 20.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Por onde deve começar uma mini-empresa?",
        options: [
          { id: "opt-a", label: "Por comprar muito material" },
          { id: "opt-b", label: "Por escolher o logótipo" },
          { id: "opt-c", label: "Por descobrir um problema e perguntar às pessoas se comprariam" },
        ],
        correctOptionId: "opt-c",
        explanation: "Sem clientes interessados, o material e o logótipo são dinheiro gasto sem retorno.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Se o preço for mais baixo do que o custo variável, vender mais aumenta o prejuízo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Cada venda perde dinheiro, por isso quantas mais, pior.",
      },
    ],
  },
  moduloHtml,
);
