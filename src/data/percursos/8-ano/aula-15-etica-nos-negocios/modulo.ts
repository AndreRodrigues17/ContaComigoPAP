import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 8.º ano — "Ética nos negócios". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "etica-nos-negocios",
    title: "Ética nos negócios",
    description: "Publicidade enganosa e contrafação.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-honesto-ou-nao",
        type: "classify",
        title: "Honesto, enganoso ou contrafação?",
        instructions: "Lê cada situação e escolhe a palavra certa.",
        config: {
          categories: [
            { id: "honesto", label: "Honesto" },
            { id: "enganoso", label: "Publicidade enganosa" },
            { id: "contrafacao", label: "Contrafação" },
          ],
          items: [
            { id: "item-defeito", label: "\"Vendo mais barato porque tem um risco na tampa\"", correctCategoryId: "honesto" },
            { id: "item-linguas", label: "\"Aprenda inglês fluente em 3 dias\"", correctCategoryId: "enganoso" },
            { id: "item-camisola", label: "Camisolas com um logótipo copiado de uma marca", correctCategoryId: "contrafacao" },
            { id: "item-gratis", label: "\"Grátis!\", mas cobra 12 € e só o diz no fim", correctCategoryId: "enganoso" },
            { id: "item-perfume", label: "Um perfume falso numa caixa igual à verdadeira", correctCategoryId: "contrafacao" },
            { id: "item-total", label: "Mostrar logo o preço com portes incluídos", correctCategoryId: "honesto" },
          ],
        },
      },
      {
        id: "atividade-consequencias",
        type: "match-pairs",
        title: "Quem perde?",
        instructions: "Liga cada ato à sua consequência.",
        config: {
          pairs: [
            { id: "par-carregador", term: "Comprar um carregador falso", definition: "Pode aquecer e pegar fogo" },
            { id: "par-promessa", term: "Prometer o que o produto não faz", definition: "A empresa pode levar uma coima" },
            { id: "par-loja", term: "Vender imitações", definition: "Prejudica as lojas que cumprem a lei" },
            { id: "par-verdade", term: "Dizer a verdade sobre um defeito", definition: "Os clientes ganham confiança e voltam" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Qual destas frases é publicidade enganosa?",
        options: [
          { id: "opt-a", label: "\"O gelado mais fixe da praia\"" },
          { id: "opt-b", label: "\"Bateria de 5000 mAh\", quando a bateria tem 3000" },
          { id: "opt-c", label: "\"Novo sabor a morango\"" },
        ],
        correctOptionId: "opt-b",
        explanation: "É uma informação que se pode medir, e é falsa. A primeira frase é só um exagero.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "O que é a contrafação?",
        options: [
          { id: "opt-a", label: "Fabricar ou vender imitações com a marca de outra empresa" },
          { id: "opt-b", label: "Vender produtos em segunda mão" },
          { id: "opt-c", label: "Vender produtos da marca do supermercado" },
        ],
        correctOptionId: "opt-a",
        explanation: "Vender usados ou ter uma marca própria é legal. Copiar a marca de outros não é.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Um produto falsificado tem a mesma garantia que o verdadeiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A marca não responde por imitações, e quem as vende costuma desaparecer.",
      },
    ],
  },
  moduloHtml,
);
