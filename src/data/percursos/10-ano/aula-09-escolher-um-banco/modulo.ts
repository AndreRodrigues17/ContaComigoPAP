import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 9 do 10.º ano — "Escolher um banco". Texto em `modulo.html`. */
export const aula9: Module = buildModule(
  {
    id: "escolher-um-banco",
    title: "Escolher um banco",
    description: "Preçário e comparador de comissões.",
    order: 9,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-custo-anual-da-conta",
        type: "match-pairs",
        title: "Quanto custa a conta num ano?",
        instructions:
          "A Leonor faz 2 transferências por mês. Soma a manutenção, o cartão e as transferências do ano e liga cada banco ao total.",
        config: {
          pairs: [
            { id: "par-norte", term: "Banco Norte: 4 € por mês, com tudo incluído", definition: "48 €" },
            { id: "par-sul", term: "Banco Sul: sem manutenção, cartão a 20 € por ano, transferências a 0,50 €", definition: "32 €" },
            { id: "par-este", term: "Banco Este: 2 € por mês, cartão a 15 € por ano, transferências grátis", definition: "39 €" },
            { id: "par-oeste", term: "Banco Oeste: sem manutenção, cartão grátis, transferências a 1,50 €", definition: "36 €" },
          ],
        },
      },
      {
        id: "atividade-o-que-importa",
        type: "classify",
        title: "O que deve pesar na escolha?",
        instructions: "Separa as boas razões para escolher um banco das que não deviam contar.",
        config: {
          categories: [
            { id: "pesa", label: "Deve pesar" },
            { id: "nao-pesa", label: "Não devia pesar" },
          ],
          items: [
            { id: "item-custo", label: "O custo total num ano", correctCategoryId: "pesa" },
            { id: "item-cor", label: "A cor do cartão", correctCategoryId: "nao-pesa" },
            { id: "item-balcao", label: "Ter um balcão perto, se precisas dele", correctCategoryId: "pesa" },
            { id: "item-famoso", label: "O futebolista do anúncio", correctCategoryId: "nao-pesa" },
            { id: "item-condicoes", label: "O que acontece quando acaba a oferta", correctCategoryId: "pesa" },
            { id: "item-autorizado", label: "Estar autorizado pelo Banco de Portugal", correctCategoryId: "pesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-9-1",
        type: "multiple-choice",
        prompt: "Um banco cobra 5,50 € por mês de manutenção. Quanto é por ano?",
        options: [
          { id: "opt-a", label: "55 €" },
          { id: "opt-b", label: "60 €" },
          { id: "opt-c", label: "66 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "5,50 € × 12 = 66 €.",
      },
      {
        id: "pergunta-9-2",
        type: "multiple-choice",
        prompt: "O anúncio diz \"conta grátis\". O que deves perguntar primeiro?",
        options: [
          { id: "opt-a", label: "Em que condições é grátis e até quando" },
          { id: "opt-b", label: "Se o cartão tem desconto no cinema" },
          { id: "opt-c", label: "Quantos clientes tem o banco" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muitas contas só são grátis com salário, idade ou gastos mínimos.",
      },
      {
        id: "pergunta-9-3",
        type: "true-false",
        prompt: "O banco mais barato é sempre a melhor escolha para todos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Também tem de ter os serviços de que precisas, como depósitos em dinheiro.",
      },
    ],
  },
  moduloHtml,
);
