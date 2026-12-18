import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 16 do 9.º ano — "Projeto: carteira a fingir". Texto em `modulo.html`. */
export const aula16: Module = buildModule(
  {
    id: "projeto-carteira-a-fingir",
    title: "Projeto: carteira a fingir",
    description: "Escolher e acompanhar investimentos.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-montar-carteira",
        type: "budget-planner",
        title: "Monta a tua carteira",
        instructions:
          "Tens 20 € a fingir, para daqui a 10 anos, e cada euro vale 50 € do teu projeto. Reparte-os todos. Os máximos obrigam-te a diversificar, mas não há uma resposta certa: pensa no risco que aceitas.",
        config: {
          totalCents: 2000,
          categories: [
            { id: "deposito", label: "Depósito a prazo", maxCents: 1000 },
            { id: "certificados", label: "Certificados de Aforro", maxCents: 1000 },
            { id: "obrigacoes", label: "Obrigações", maxCents: 1000 },
            { id: "fundo", label: "Fundo com ações de todo o mundo", maxCents: 1000 },
            { id: "acao", label: "Ações de uma só empresa", maxCents: 300 },
          ],
        },
      },
      {
        id: "atividade-resultado-da-carteira",
        type: "match-pairs",
        title: "Como correu a carteira?",
        instructions:
          "Uma carteira tinha 300 € em ações, 300 € em obrigações e 400 € em certificados. As ações subiram 10%, as obrigações desceram 3% e os certificados subiram 1%. Liga cada conta ao resultado.",
        config: {
          pairs: [
            { id: "par-acoes", term: "Valor das ações", definition: "330 €" },
            { id: "par-obrigacoes", term: "Valor das obrigações", definition: "291 €" },
            { id: "par-certificados", term: "Valor dos certificados", definition: "404 €" },
            { id: "par-total", term: "Valor da carteira toda", definition: "1025 €" },
            { id: "par-rendibilidade", term: "Rendibilidade da carteira", definition: "2,5%" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "Começaste com 1000 € e acabaste com 985 €. Qual foi a rendibilidade?",
        options: [
          { id: "opt-a", label: "−1,5%" },
          { id: "opt-b", label: "−15%" },
          { id: "opt-c", label: "+1,5%" },
        ],
        correctOptionId: "opt-a",
        explanation: "Perdeste 15 €, e 15 a dividir por 1000 dá 0,015, ou seja, 1,5%.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Qual é a primeira coisa a decidir numa carteira?",
        options: [
          { id: "opt-a", label: "A empresa que está na moda" },
          { id: "opt-b", label: "O objetivo e o prazo" },
          { id: "opt-c", label: "O que os colegas escolheram" },
        ],
        correctOptionId: "opt-b",
        explanation: "São o objetivo e o prazo que dizem quanto risco faz sentido.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Quem ganhou mais em dois meses é de certeza quem investe melhor.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Em tão pouco tempo, a sorte pesa muito.",
      },
    ],
  },
  moduloHtml,
);
