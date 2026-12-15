import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 6.º ano — "O PIN é segredo". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "o-pin-e-segredo",
    title: "O PIN é segredo",
    description: "Proteger o cartão e o telemóvel.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-seguro-ou-perigoso",
        type: "classify",
        title: "Seguro ou perigoso?",
        instructions: "Diz se cada atitude protege o teu dinheiro ou se o põe em perigo.",
        config: {
          categories: [
            { id: "seguro", label: "Seguro" },
            { id: "perigoso", label: "Perigoso" },
          ],
          items: [
            { id: "item-tapar", label: "Tapar o teclado ao marcar o PIN", correctCategoryId: "seguro" },
            { id: "item-escrever", label: "Escrever o PIN nas costas do cartão", correctCategoryId: "perigoso" },
            { id: "item-link", label: "Carregar num link de uma SMS que pede o PIN", correctCategoryId: "perigoso" },
            { id: "item-bloqueio", label: "Ter um código de bloqueio no telemóvel", correctCategoryId: "seguro" },
            { id: "item-amigo", label: "Dizer o PIN ao melhor amigo", correctCategoryId: "perigoso" },
            { id: "item-avisar", label: "Avisar os pais logo que o cartão se perde", correctCategoryId: "seguro" },
            { id: "item-codigo-sms", label: "Dar a alguém ao telefone o código que chegou por SMS", correctCategoryId: "perigoso" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Recebes um e-mail do \"banco\" a pedir o teu PIN. O que fazes?",
        options: [
          { id: "opt-a", label: "Não respondo e mostro a um adulto: é uma burla" },
          { id: "opt-b", label: "Respondo com o PIN" },
          { id: "opt-c", label: "Envio só metade do PIN" },
        ],
        correctOptionId: "opt-a",
        explanation: "O banco nunca pede o PIN. Isto chama-se phishing.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Perdeste o cartão. Qual é a primeira coisa a fazer?",
        options: [
          { id: "opt-a", label: "Avisar logo os pais para o cancelarem" },
          { id: "opt-b", label: "Esperar uma semana para ver se aparece" },
          { id: "opt-c", label: "Não dizer nada a ninguém" },
        ],
        correctOptionId: "opt-a",
        explanation: "Quanto mais depressa se cancela, menos risco há.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Pode-se partilhar o PIN com um amigo de confiança.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O PIN é só teu (e dos teus pais).",
      },
    ],
  },
  moduloHtml,
);
