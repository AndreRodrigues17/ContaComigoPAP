import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 10.º ano — "Débitos diretos". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "debitos-diretos",
    title: "Débitos diretos",
    description: "Autorizar, controlar e cancelar.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-fazer-ao-debito",
        type: "match-pairs",
        title: "O que fazes em cada caso?",
        instructions: "Liga cada situação ao que deves fazer.",
        config: {
          pairs: [
            { id: "par-desconhecido", term: "Uma empresa que nunca autorizaste cobrou-te 20 €", definition: "Pedir a devolução: tens 13 meses" },
            { id: "par-a-mais", term: "A empresa da água, que autorizaste, cobrou a mais há 3 semanas", definition: "Pedir a devolução: tens 8 semanas" },
            { id: "par-sair", term: "Queres sair do ginásio", definition: "Cancelar primeiro o contrato e depois a autorização" },
            { id: "par-medo", term: "Tens medo de uma fatura da luz enorme", definition: "Definir um valor máximo por cobrança" },
          ],
        },
      },
      {
        id: "atividade-revisao-dos-debitos",
        type: "classify",
        title: "Manter ou tratar?",
        instructions: "A Petra está a rever a lista de débitos diretos. Decide o que fazer com cada um.",
        config: {
          categories: [
            { id: "manter", label: "Manter" },
            { id: "tratar", label: "Tratar já" },
          ],
          items: [
            { id: "item-luz", label: "Luz da casa onde vive, com o valor do costume", correctCategoryId: "manter" },
            { id: "item-revista", label: "Revista digital que nunca abre, 7 € por mês", correctCategoryId: "tratar" },
            { id: "item-antiga", label: "Internet da casa de onde já saiu", correctCategoryId: "tratar" },
            { id: "item-seguro", label: "Seguro do carro que usa todos os dias", correctCategoryId: "manter" },
            { id: "item-estranha", label: "Empresa que não conhece, 12,50 €", correctCategoryId: "tratar" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "Pagaste 29 € por mês durante 6 meses por um ginásio que não usaste. Quanto perdeste?",
        options: [
          { id: "opt-a", label: "174 €" },
          { id: "opt-b", label: "164 €" },
          { id: "opt-c", label: "290 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "29 € × 6 = 174 €.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Descobres uma cobrança que nunca autorizaste. Quanto tempo tens para pedir a devolução?",
        options: [
          { id: "opt-a", label: "24 horas" },
          { id: "opt-b", label: "8 semanas" },
          { id: "opt-c", label: "13 meses" },
        ],
        correctOptionId: "opt-c",
        explanation: "As 8 semanas são para os débitos que autorizaste. Mesmo assim, queixa-te logo.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Se cancelares o débito direto no banco, o contrato com a empresa também acaba.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Só muda a forma de pagar. Enquanto houver contrato, continuas a dever.",
      },
    ],
  },
  moduloHtml,
);
