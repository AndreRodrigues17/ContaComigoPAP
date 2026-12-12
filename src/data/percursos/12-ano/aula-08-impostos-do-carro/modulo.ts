import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 12.º ano — "Impostos do carro". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "impostos-do-carro",
    title: "Impostos do carro",
    description: "ISV e IUC.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-desmontar-o-preco",
        type: "match-pairs",
        title: "Desmonta o preço",
        instructions: "Um carro custa 20 000 € sem impostos e paga 2000 € de ISV (valor de exemplo). O IVA é de 23%, sobre o preço já com ISV. Liga cada parte ao valor.",
        config: {
          pairs: [
            { id: "par-base", term: "Valor sobre o qual se calcula o IVA", definition: "22 000 €" },
            { id: "par-iva", term: "IVA", definition: "5060 €" },
            { id: "par-final", term: "Preço final", definition: "27 060 €" },
            { id: "par-impostos", term: "Total de impostos", definition: "7060 €" },
          ],
        },
      },
      {
        id: "atividade-isv-ou-iuc",
        type: "classify",
        title: "ISV ou IUC?",
        instructions: "Diz de que imposto fala cada frase.",
        config: {
          categories: [
            { id: "isv", label: "ISV" },
            { id: "iuc", label: "IUC" },
          ],
          items: [
            { id: "item-primeira", label: "Paga-se quando o carro recebe a primeira matrícula portuguesa", correctCategoryId: "isv" },
            { id: "item-parado", label: "Paga-se mesmo com o carro parado na garagem", correctCategoryId: "iuc" },
            { id: "item-importado", label: "Encarece um usado trazido de França", correctCategoryId: "isv" },
            { id: "item-registo", label: "Continua a chegar a quem vendeu, se o registo não mudar", correctCategoryId: "iuc" },
            { id: "item-outubro", label: "Em 2027, até 500 €, paga-se em outubro", correctCategoryId: "iuc" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Num carro novo, sobre que valor se calcula o IVA?",
        options: [
          { id: "opt-a", label: "Só sobre o ISV" },
          { id: "opt-b", label: "Só sobre o preço sem impostos" },
          { id: "opt-c", label: "Sobre o preço já com o ISV" },
        ],
        correctOptionId: "opt-c",
        explanation: "É imposto sobre imposto, como acontece com os combustíveis.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Vendeste o teu carro a um particular. O que deves confirmar?",
        options: [
          { id: "opt-a", label: "Que ele gosta da cor" },
          { id: "opt-b", label: "Que o registo passou para o nome dele" },
          { id: "opt-c", label: "Que pagou outra vez o ISV" },
        ],
        correctOptionId: "opt-b",
        explanation: "Enquanto o carro estiver em teu nome, o IUC é teu.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Um carro só elétrico não paga ISV nem IUC.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira, com as regras de 2026. Os benefícios podem mudar, por isso confirma antes de comprar.",
      },
    ],
  },
  moduloHtml,
);
