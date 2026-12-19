import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 10.º ano — "Consumo responsável". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "consumo-responsavel",
    title: "Consumo responsável",
    description: "O impacto ambiental e social das compras.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-custo-por-utilizacao",
        type: "match-pairs",
        title: "Quanto custa cada uso?",
        instructions: "Divide o preço pelo número de utilizações e liga cada compra ao custo por uso.",
        config: {
          pairs: [
            { id: "par-casaco", term: "Casaco de 120 € usado 240 vezes", definition: "0,50 €" },
            { id: "par-vestido", term: "Vestido de 45 € usado 3 vezes", definition: "15 €" },
            { id: "par-garrafa", term: "Garrafa reutilizável de 20 € usada 400 vezes", definition: "0,05 €" },
            { id: "par-tenis", term: "Ténis de 30 € usados 20 vezes", definition: "1,50 €" },
          ],
        },
      },
      {
        id: "atividade-facto-ou-conversa",
        type: "classify",
        title: "Facto ou conversa?",
        instructions: "Decide se a frase do rótulo dá informação a sério ou se é só publicidade vaga.",
        config: {
          categories: [
            { id: "facto", label: "Facto que se pode verificar" },
            { id: "conversa", label: "Conversa vaga" },
          ],
          items: [
            { id: "item-amigo", label: "\"Amigo do planeta\"", correctCategoryId: "conversa" },
            { id: "item-reciclado", label: "\"80% de algodão reciclado, com certificado\"", correctCategoryId: "facto" },
            { id: "item-coracao", label: "\"Feito com o coração, a pensar na natureza\"", correctCategoryId: "conversa" },
            { id: "item-pecas", label: "\"Peças de substituição durante 10 anos\"", correctCategoryId: "facto" },
            { id: "item-eco", label: "\"Gama eco\"", correctCategoryId: "conversa" },
            { id: "item-fabrica", label: "\"Fabricado em Guimarães, na fábrica indicada no site\"", correctCategoryId: "facto" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Umas calças de 60 € duram 150 utilizações. Outras, de 20 €, duram 20. Quais custam menos por uso?",
        options: [
          { id: "opt-a", label: "As de 20 €" },
          { id: "opt-b", label: "Custam o mesmo" },
          { id: "opt-c", label: "As de 60 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "60 € ÷ 150 = 0,40 € por uso, e 20 € ÷ 20 = 1 € por uso.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "O que é greenwashing?",
        options: [
          { id: "opt-a", label: "Lavar a roupa com água fria" },
          { id: "opt-b", label: "Parecer sustentável sem o ser" },
          { id: "opt-c", label: "Reciclar plástico" },
        ],
        correctOptionId: "opt-b",
        explanation: "Usa palavras bonitas e cores verdes sem dar provas.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Usar durante mais tempo o que já se tem ajuda o ambiente e a carteira.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Evita gastar dinheiro e evita fabricar uma coisa nova.",
      },
    ],
  },
  moduloHtml,
);
