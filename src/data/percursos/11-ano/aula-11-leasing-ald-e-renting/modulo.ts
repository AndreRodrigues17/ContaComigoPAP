import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 11.º ano — "Leasing, ALD e renting". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "leasing-ald-e-renting",
    title: "Leasing, ALD e renting",
    description: "Usar sem comprar.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-leasing-ald-renting",
        type: "classify",
        title: "Leasing, ALD ou renting?",
        instructions: "Lê cada frase e diz de que contrato se trata.",
        config: {
          categories: [
            { id: "leasing", label: "Leasing" },
            { id: "ald", label: "ALD" },
            { id: "renting", label: "Renting" },
          ],
          items: [
            { id: "item-escolhe", label: "No fim, escolho entre comprar pelo valor residual ou entregar", correctCategoryId: "leasing" },
            { id: "item-oficina", label: "A renda já inclui revisões, seguro e pneus", correctCategoryId: "renting" },
            { id: "item-obrigado", label: "Já ficou combinado que compro o carro no fim", correctCategoryId: "ald" },
            { id: "item-km", label: "Pago a mais se passar os quilómetros e devolvo o carro", correctCategoryId: "renting" },
          ],
        },
      },
      {
        id: "atividade-contas-do-carro",
        type: "match-pairs",
        title: "Faz as contas aos quatro anos",
        instructions: "São 48 meses em todos os casos. Calcula cada total e liga-o ao valor.",
        config: {
          pairs: [
            { id: "par-renting", term: "Renting de 300 € por mês, com tudo incluído", definition: "14 400 €" },
            { id: "par-leasing", term: "Leasing: entrada de 2000 €, 48 rendas de 250 € e residual de 1500 €", definition: "15 500 €" },
            { id: "par-seguro", term: "Seguro e revisões do leasing: 75 € por mês", definition: "3600 €" },
            { id: "par-km", term: "5000 km a mais no renting, a 0,10 € cada", definition: "500 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "O que é o valor residual?",
        options: [
          { id: "opt-a", label: "A multa por quilómetros a mais" },
          { id: "opt-b", label: "O valor combinado para comprares o carro no fim do contrato" },
          { id: "opt-c", label: "A primeira renda" },
        ],
        correctOptionId: "opt-b",
        explanation: "Fica definido no início, e deves somá-lo quando comparas propostas.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "A Rosália só precisa de carro durante 3 anos e não quer tratar de oficinas. O que combina mais com ela?",
        options: [
          { id: "opt-a", label: "ALD" },
          { id: "opt-b", label: "Crédito automóvel a 8 anos" },
          { id: "opt-c", label: "Renting" },
        ],
        correctOptionId: "opt-c",
        explanation: "Usa o carro com os serviços incluídos e devolve-o no fim.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Durante o leasing, o carro pertence à financeira.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Só passa a ser teu se o comprares no fim.",
      },
    ],
  },
  moduloHtml,
);
