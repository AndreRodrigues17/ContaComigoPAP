import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 10.º ano — "Roubo de identidade". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "roubo-de-identidade",
    title: "Roubo de identidade",
    description: "Falsos funcionários do banco e cópia de cartões.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-banco-ou-burlao",
        type: "classify",
        title: "Banco ou burlão?",
        instructions: "Lê o que te dizem ao telefone e decide quem está do outro lado.",
        config: {
          categories: [
            { id: "banco", label: "Pode ser o banco" },
            { id: "burlao", label: "É burla" },
          ],
          items: [
            { id: "item-codigo", label: "\"Diga-me o código que recebeu por SMS\"", correctCategoryId: "burlao" },
            { id: "item-balcao", label: "\"Se preferir, passe pelo balcão para confirmar\"", correctCategoryId: "banco" },
            { id: "item-segura", label: "\"Transfira tudo para uma conta segura\"", correctCategoryId: "burlao" },
            { id: "item-segredo", label: "\"Não conte a ninguém, nem à sua família\"", correctCategoryId: "burlao" },
            { id: "item-desligar", label: "\"Pode desligar e ligar para o número do seu cartão\"", correctCategoryId: "banco" },
            { id: "item-aprovar", label: "\"Aprove a notificação no telemóvel para cancelarmos o roubo\"", correctCategoryId: "burlao" },
          ],
        },
      },
      {
        id: "atividade-como-te-defendes",
        type: "match-pairs",
        title: "Como te defendes?",
        instructions: "Liga cada situação à melhor defesa.",
        config: {
          pairs: [
            { id: "par-chamada", term: "Chamada suspeita do \"banco\"", definition: "Desligar e ligar para o número oficial" },
            { id: "par-copia", term: "Pedem cópia do cartão de cidadão", definition: "Escrever por cima para que serve e a data" },
            { id: "par-pagar", term: "Pagar num terminal", definition: "Tapar o teclado e não perder o cartão de vista" },
            { id: "par-perdido", term: "Perdeste o cartão do banco", definition: "Bloqueá-lo logo na aplicação ou por telefone" },
            { id: "par-credito", term: "Suspeitas de um crédito em teu nome", definition: "Consultar o mapa de créditos no Banco de Portugal" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "No ecrã aparece o nome do teu banco. O que podes concluir?",
        options: [
          { id: "opt-a", label: "Que é mesmo o banco" },
          { id: "opt-b", label: "Nada: o nome e o número podem ser falsificados" },
          { id: "opt-c", label: "Que a conta já foi roubada" },
        ],
        correctOptionId: "opt-b",
        explanation: "Por isso deves desligar e ligar tu para o número oficial.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Já deste o código a um burlão. O que fazes primeiro?",
        options: [
          { id: "opt-a", label: "Ligas já ao banco para bloquear os acessos" },
          { id: "opt-b", label: "Esperas para ver se falta dinheiro" },
          { id: "opt-c", label: "Ligas de volta ao burlão" },
        ],
        correctOptionId: "opt-a",
        explanation: "Cada minuto conta. Depois guarda as provas e apresenta queixa.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Às vezes, o banco pede aos clientes que transfiram o dinheiro para uma \"conta segura\".",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Se houver perigo, o banco bloqueia a conta. Não precisa que mudes o dinheiro de sítio.",
      },
    ],
  },
  moduloHtml,
);
