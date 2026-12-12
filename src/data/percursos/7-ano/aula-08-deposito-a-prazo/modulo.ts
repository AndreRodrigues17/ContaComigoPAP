import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 7.º ano — "Depósito a prazo". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "deposito-a-prazo",
    title: "Depósito a prazo",
    description: "Prazo, taxa e levantar antes do tempo.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-juros-do-deposito-a-prazo",
        type: "simple-interest",
        title: "Quanto rende este depósito?",
        instructions: "Usa a fórmula juros = capital × taxa × anos. Ainda sem contar com o imposto.",
        config: {
          scenarioLabel: "A Graça põe 2000 € num depósito a prazo com taxa de 2,5% ao ano, durante 2 anos.",
          capitalCents: 200000,
          ratePercent: 2.5,
          years: 2,
        },
      },
      {
        id: "atividade-ler-o-deposito",
        type: "match-pairs",
        title: "O que confirmar antes de assinar",
        instructions: "Liga cada palavra à pergunta a que responde.",
        config: {
          pairs: [
            { id: "par-prazo", term: "Prazo", definition: "Quanto tempo fica o dinheiro no banco?" },
            { id: "par-taxa", term: "Taxa de juro", definition: "Que percentagem rende por ano?" },
            { id: "par-mobilizacao", term: "Mobilização antecipada", definition: "Posso levantar antes do fim? Quanto perco?" },
            { id: "par-renovacao", term: "Renovação automática", definition: "O que acontece quando o prazo acaba?" },
            { id: "par-fundo", term: "Fundo de Garantia de Depósitos", definition: "Quem me devolve o dinheiro se o banco falir?" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Depositas 800 € a 3% ao ano, mas só durante 6 meses. Quanto recebes de juros?",
        options: [
          { id: "opt-a", label: "12 €" },
          { id: "opt-b", label: "24 €" },
          { id: "opt-c", label: "144 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Um ano dava 800 × 0,03 = 24 €. Seis meses são metade: 12 €.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Podes precisar do dinheiro a qualquer momento. O que é mais importante confirmar?",
        options: [
          { id: "opt-a", label: "A cor do cartão" },
          { id: "opt-b", label: "Se podes levantar antes do fim e quanto perdes" },
          { id: "opt-c", label: "O número de balcões do banco" },
        ],
        correctOptionId: "opt-b",
        explanation: "Há depósitos que não deixam levantar antes do fim e outros em que se perdem juros.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Se o banco falir, os depósitos até 100 000 € por pessoa estão protegidos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Quem garante esse valor é o Fundo de Garantia de Depósitos.",
      },
    ],
  },
  moduloHtml,
);
