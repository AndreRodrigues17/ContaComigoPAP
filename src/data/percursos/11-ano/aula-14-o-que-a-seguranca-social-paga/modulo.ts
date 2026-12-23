import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 11.º ano — "O que a Segurança Social paga". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "o-que-a-seguranca-social-paga",
    title: "O que a Segurança Social paga",
    description: "Desemprego, doença, parentalidade e pensões.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-apoio-pedir",
        type: "classify",
        title: "Que apoio devem pedir?",
        instructions: "Lê cada situação e escolhe o apoio certo.",
        config: {
          categories: [
            { id: "desemprego", label: "Desemprego" },
            { id: "doenca", label: "Doença" },
            { id: "parental", label: "Parental" },
            { id: "pensao", label: "Pensão" },
          ],
          items: [
            { id: "item-fabrica", label: "A fábrica fechou depois de 6 anos de trabalho", correctCategoryId: "desemprego" },
            { id: "item-costas", label: "Foi operada às costas e tem baixa de 40 dias", correctCategoryId: "doenca" },
            { id: "item-bebe", label: "Nasceu o primeiro filho do casal", correctCategoryId: "parental" },
            { id: "item-67", label: "Tem 67 anos e 38 anos de descontos", correctCategoryId: "pensao" },
            { id: "item-termo", label: "O contrato a termo acabou e não foi renovado", correctCategoryId: "desemprego" },
          ],
        },
      },
      {
        id: "atividade-quanto-recebem",
        type: "match-pairs",
        title: "Quanto recebem?",
        instructions:
          "Usa as regras da aula: 65% no desemprego, com o máximo de 1342,83 €, e 55% na doença, sem os 3 primeiros dias. Aqui não contes com o limite dos 75% do líquido. Liga cada caso ao valor.",
        config: {
          pairs: [
            { id: "par-desemprego", term: "Desemprego, com 1000 € de referência", definition: "650 €" },
            { id: "par-maximo", term: "Desemprego, com 3000 € de referência", definition: "1342,83 €" },
            { id: "par-baixa", term: "Baixa de 13 dias, a ganhar 40 € por dia", definition: "220 €" },
            { id: "par-curta", term: "Baixa de 3 dias por gripe", definition: "0 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Quem se despede por sua vontade, sem um motivo previsto na lei, tem direito ao subsídio de desemprego?",
        options: [
          { id: "opt-a", label: "Sim, a 100%" },
          { id: "opt-b", label: "Em regra, não" },
          { id: "opt-c", label: "Sim, durante três anos" },
        ],
        correctOptionId: "opt-b",
        explanation: "O subsídio é para quem perde o emprego sem querer. Pensa nisso antes de saíres.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Porque é que o fundo de emergência continua a ser preciso?",
        options: [
          { id: "opt-a", label: "Porque os subsídios quase nunca pagam o salário inteiro" },
          { id: "opt-b", label: "Porque a Segurança Social só paga pensões" },
          { id: "opt-c", label: "Porque é obrigatório por lei" },
        ],
        correctOptionId: "opt-a",
        explanation: "Entre 65% do salário e as tuas despesas pode haver um buraco.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Quem descontou mais anos recebe, em regra, uma pensão maior.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Contam os anos e o valor dos salários declarados.",
      },
    ],
  },
  moduloHtml,
);
