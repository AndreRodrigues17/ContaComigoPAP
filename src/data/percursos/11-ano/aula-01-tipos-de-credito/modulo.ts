import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 11.º ano — "Tipos de crédito". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "tipos-de-credito",
    title: "Tipos de crédito",
    description: "Pessoal, automóvel, habitação e revolving.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-credito-e",
        type: "classify",
        title: "Que crédito é este?",
        instructions: "Lê cada descrição e diz de que tipo de crédito se trata.",
        config: {
          categories: [
            { id: "habitacao", label: "Habitação" },
            { id: "automovel", label: "Automóvel" },
            { id: "pessoal", label: "Pessoal" },
            { id: "revolving", label: "Revolving" },
          ],
          items: [
            { id: "item-30-anos", label: "30 anos a pagar, com a casa como garantia", correctCategoryId: "habitacao" },
            { id: "item-cartao", label: "Limite de 1000 € no cartão, que volta a ficar livre quando pagas", correctCategoryId: "revolving" },
            { id: "item-curso", label: "3000 € para pagar um curso, em 24 prestações", correctCategoryId: "pessoal" },
            { id: "item-reserva", label: "5 anos a pagar, com reserva de propriedade até ao fim", correctCategoryId: "automovel" },
            { id: "item-ordenado", label: "Descoberto da conta-ordenado, usado todos os meses", correctCategoryId: "revolving" },
            { id: "item-dentista", label: "2500 € para o dentista, sem dar nenhum bem como garantia", correctCategoryId: "pessoal" },
          ],
        },
      },
      {
        id: "atividade-dura-mais-do-que-a-compra",
        type: "classify",
        title: "O prazo faz sentido?",
        instructions: "Um crédito não deve durar mais do que aquilo que paga. Avalia cada caso.",
        config: {
          categories: [
            { id: "sentido", label: "Faz sentido" },
            { id: "exagero", label: "Dura demais" },
          ],
          items: [
            { id: "item-casa", label: "Casa, em 30 anos", correctCategoryId: "sentido" },
            { id: "item-festa", label: "Festa de anos, em 3 anos", correctCategoryId: "exagero" },
            { id: "item-carro", label: "Carro quase novo, em 5 anos", correctCategoryId: "sentido" },
            { id: "item-telemovel", label: "Telemóvel, em 6 anos", correctCategoryId: "exagero" },
            { id: "item-obras", label: "Telhado novo, em 4 anos", correctCategoryId: "sentido" },
            { id: "item-ferias", label: "Uma semana de praia, em 2 anos", correctCategoryId: "exagero" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Porque é que o crédito à habitação costuma ter uma taxa mais baixa?",
        options: [
          { id: "opt-a", label: "Porque é para valores pequenos" },
          { id: "opt-b", label: "Porque o Estado paga os juros" },
          { id: "opt-c", label: "Porque a casa serve de garantia ao banco" },
        ],
        correctOptionId: "opt-c",
        explanation: "Com garantia, o risco do banco é menor, e ele pode cobrar menos.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "O que distingue o crédito revolving?",
        options: [
          { id: "opt-a", label: "Não tem uma data de fim: o que pagas volta a ficar disponível" },
          { id: "opt-b", label: "Só serve para comprar casa" },
          { id: "opt-c", label: "Não paga juros" },
        ],
        correctOptionId: "opt-a",
        explanation: "É por isso que se pode passar anos a pagar sem a dívida acabar.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Quanto mais rápido e fácil é um crédito, mais barato costuma ser.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Costuma ser ao contrário: a facilidade paga-se na taxa.",
      },
    ],
  },
  moduloHtml,
);
