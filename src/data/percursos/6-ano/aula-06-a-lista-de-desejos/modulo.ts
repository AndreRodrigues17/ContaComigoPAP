import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 6.º ano — "A lista de desejos". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "a-lista-de-desejos",
    title: "A lista de desejos",
    description: "Pôr prioridades nas compras.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-prioridades-da-lista",
        type: "priority-order",
        title: "Ordenar a lista do Vasco",
        instructions:
          "Ordena a lista de desejos do Vasco, da mais importante para a menos importante. Lembra-te: os ténis do futebol estão rotos e o aniversário do irmão é para a semana.",
        config: {
          items: [
            { id: "desejo-poster", label: "Poster da equipa (8 €)" },
            { id: "desejo-tenis", label: "Ténis para os treinos, os antigos estão rotos (40 €)" },
            { id: "desejo-jogo", label: "Jogo novo para a consola (30 €)" },
            { id: "desejo-prenda", label: "Prenda de anos do irmão, para a semana (10 €)" },
            { id: "desejo-bone", label: "Boné igual ao dos amigos (15 €)" },
          ],
          referenceOrder: ["desejo-tenis", "desejo-prenda", "desejo-jogo", "desejo-bone", "desejo-poster"],
          explanation:
            "Primeiro o que é preciso (os ténis), depois o que tem data marcada (a prenda). Os outros desejos podem esperar.",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "O que deve vir primeiro numa lista de desejos?",
        options: [
          { id: "opt-a", label: "As necessidades e o que tem data marcada" },
          { id: "opt-b", label: "O que é mais caro" },
          { id: "opt-c", label: "O que os amigos têm" },
        ],
        correctOptionId: "opt-a",
        explanation: "Primeiro o que é preciso, depois o que pode esperar.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "Os desejos da lista custam 40 €, 30 € e 8 €. Quanto custam ao todo?",
        options: [
          { id: "opt-a", label: "68 €" },
          { id: "opt-b", label: "78 €" },
          { id: "opt-c", label: "88 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "40 € + 30 € + 8 € = 78 €. Por isso é preciso escolher.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "É normal riscar coisas da lista de desejos quando deixamos de as querer.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Os gostos mudam, e esse dinheiro fica poupado.",
      },
    ],
  },
  moduloHtml,
);
