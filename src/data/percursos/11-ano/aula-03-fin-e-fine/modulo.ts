import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 11.º ano — "FIN e FINE". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "fin-e-fine",
    title: "FIN e FINE",
    description: "As fichas de informação que o banco tem de entregar.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-onde-esta-na-ficha",
        type: "match-pairs",
        title: "Em que linha está a resposta?",
        instructions: "Tens uma ficha à frente e várias dúvidas. Liga cada pergunta à linha onde está a resposta.",
        config: {
          pairs: [
            { id: "par-total", term: "Quanto vou pagar ao todo?", definition: "MTIC" },
            { id: "par-comparar", term: "Que taxa uso para comparar com outro banco?", definition: "TAEG" },
            { id: "par-antes", term: "E se quiser pagar tudo mais cedo?", definition: "Reembolso antecipado" },
            { id: "par-falhar", term: "O que acontece se falhar um mês?", definition: "Incumprimento" },
            { id: "par-obrigado", term: "Tenho de fazer um seguro de vida?", definition: "Seguros exigidos" },
          ],
        },
      },
      {
        id: "atividade-fin-ou-fine",
        type: "classify",
        title: "FIN ou FINE?",
        instructions: "Diz que ficha deves pedir em cada caso.",
        config: {
          categories: [
            { id: "fin", label: "FIN" },
            { id: "fine", label: "FINE" },
          ],
          items: [
            { id: "item-apartamento", label: "Crédito para comprar um apartamento", correctCategoryId: "fine" },
            { id: "item-carro", label: "Crédito para um carro", correctCategoryId: "fin" },
            { id: "item-deposito", label: "Depósito a prazo", correctCategoryId: "fin" },
            { id: "item-construir", label: "Crédito para construir casa", correctCategoryId: "fine" },
            { id: "item-cartao", label: "Cartão de crédito", correctCategoryId: "fin" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Porque é que a ficha se chama \"normalizada\"?",
        options: [
          { id: "opt-a", label: "Porque é escrita à mão" },
          { id: "opt-b", label: "Porque tem a mesma ordem em todos os bancos" },
          { id: "opt-c", label: "Porque só serve para pessoas normais" },
        ],
        correctOptionId: "opt-b",
        explanation: "É o que permite comparar duas propostas linha a linha.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Assinaste um crédito pessoal há 5 dias e arrependeste-te. O que podes fazer?",
        options: [
          { id: "opt-a", label: "Nada, já está assinado" },
          { id: "opt-b", label: "Deixar de pagar" },
          { id: "opt-c", label: "Desistir por escrito e devolver o dinheiro com os juros desses dias" },
        ],
        correctOptionId: "opt-c",
        explanation: "Tens 14 dias, e não precisas de explicar porquê.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "O banco pode entregar a ficha só depois de o contrato estar assinado.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A ficha serve para decidires, por isso tem de vir antes.",
      },
    ],
  },
  moduloHtml,
);
