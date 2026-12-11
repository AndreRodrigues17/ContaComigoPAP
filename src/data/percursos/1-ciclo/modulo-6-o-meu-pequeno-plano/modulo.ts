import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 6 do 1.º Ciclo — "O meu pequeno plano". Texto em `modulo.html`. */
export const modulo6: Module = buildModule(
  {
    id: "o-meu-pequeno-plano",
    title: "O meu pequeno plano",
    description: "Junta tudo o que aprendeste: receber, guardar e gastar.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-dividir-mesada",
        type: "split-allowance",
        title: "Divide a tua mesada",
        instructions:
          "Tens 10 €. Divide o valor entre Guardar, Gastar e Partilhar (esta última é opcional). O total tem de ser exatamente 10 €.",
        config: {
          totalCents: 1000,
          parts: [
            { id: "guardar", label: "Guardar" },
            { id: "gastar", label: "Gastar" },
            { id: "partilhar", label: "Partilhar / Oferecer", optional: true },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Quais são as três partes de um pequeno plano de mesada?",
        options: [
          { id: "opt-a", label: "Guardar, Gastar e Partilhar" },
          { id: "opt-b", label: "Comprar, Vender e Trocar" },
          { id: "opt-c", label: "Contar, Somar e Multiplicar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O plano organiza-se em Guardar, Gastar e Partilhar.",
      },
      {
        id: "pergunta-6-2",
        type: "true-false",
        prompt: "A parte de Partilhar é obrigatória em qualquer plano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! Partilhar é opcional. Cada pessoa decide se quer incluir essa parte.",
      },
      {
        id: "pergunta-6-3",
        type: "multiple-choice",
        prompt: "Qual destas opções ajuda o dinheiro a durar mais tempo?",
        options: [
          { id: "opt-a", label: "Gastar tudo assim que o recebes" },
          { id: "opt-b", label: "Ter um pequeno plano para o organizar" },
          { id: "opt-c", label: "Esquecer onde guardaste o dinheiro" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Um pequeno plano ajuda a organizar e a fazer o dinheiro render mais.",
      },
      {
        id: "pergunta-6-4",
        type: "multiple-choice",
        prompt: "O que aprendeste sobre o dinheiro ao longo deste percurso?",
        options: [
          { id: "opt-a", label: "Para que serve, como reconhecê-lo, poupar e gastar bem" },
          { id: "opt-b", label: "Nada de novo" },
          { id: "opt-c", label: "Só a contar moedas" },
        ],
        correctOptionId: "opt-a",
        explanation:
          "Parabéns! Aprendeste muito: o que é o dinheiro, moedas e notas, necessidades e desejos, poupar e gastar com responsabilidade.",
      },
    ],
  },
  moduloHtml,
);
