import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 12.º ano — "Criar o próprio negócio". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "criar-o-proprio-negocio",
    title: "Criar o próprio negócio",
    description: "Abrir atividade, capitais próprios e alheios.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-proprios-ou-alheios",
        type: "classify",
        title: "Próprios ou alheios?",
        instructions: "Diz de onde vem cada dinheiro do negócio.",
        config: {
          categories: [
            { id: "proprios", label: "Capitais próprios" },
            { id: "alheios", label: "Capitais alheios" },
          ],
          items: [
            { id: "item-poupancas", label: "Poupanças da dona do negócio", correctCategoryId: "proprios" },
            { id: "item-banco", label: "Empréstimo do banco, a 4 anos", correctCategoryId: "alheios" },
            { id: "item-fornecedor", label: "Farinha que o fornecedor deixa pagar a 30 dias", correctCategoryId: "alheios" },
            { id: "item-socia", label: "Dinheiro que uma sócia põe na empresa", correctCategoryId: "proprios" },
            { id: "item-lucro", label: "Lucro do ano passado que ficou na empresa", correctCategoryId: "proprios" },
          ],
        },
      },
      {
        id: "atividade-contas-do-negocio",
        type: "match-pairs",
        title: "As contas antes de abrir",
        instructions:
          "Uma loja de velas precisa de 8000 €: 5000 € dos donos e o resto do banco. Cada vela vende-se a 12 € e custa 7 €. Os custos fixos são 450 € por mês. Liga cada pergunta ao valor.",
        config: {
          pairs: [
            { id: "par-alheios", term: "Quanto são os capitais alheios?", definition: "3000 €" },
            { id: "par-margem", term: "Qual é a margem de cada vela?", definition: "5 €" },
            { id: "par-equilibrio", term: "Quantas velas por mês para não perder dinheiro?", definition: "90 velas" },
            { id: "par-lucro", term: "Qual é o lucro se vender 130 velas num mês, antes de juros e impostos?", definition: "200 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Trabalhas em nome individual e o negócio fica a dever 9000 €. O que pode acontecer?",
        options: [
          { id: "opt-a", label: "Nada, a dívida desaparece" },
          { id: "opt-b", label: "O Estado paga por ti" },
          { id: "opt-c", label: "Podem cobrar-te com os teus bens pessoais" },
        ],
        correctOptionId: "opt-c",
        explanation: "Não há separação entre ti e o negócio. Numa sociedade, em regra, há.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "Qual é a principal vantagem dos capitais próprios?",
        options: [
          { id: "opt-a", label: "Garantem lucro" },
          { id: "opt-b", label: "Não têm prestações nem juros para pagar" },
          { id: "opt-c", label: "São sempre ilimitados" },
        ],
        correctOptionId: "opt-b",
        explanation: "Num mês sem vendas, ninguém te bate à porta. Mas podes perder o que lá puseste.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "É boa ideia ter uma conta bancária só para o negócio.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Só assim se vê se o negócio se paga a si próprio.",
      },
    ],
  },
  moduloHtml,
);
