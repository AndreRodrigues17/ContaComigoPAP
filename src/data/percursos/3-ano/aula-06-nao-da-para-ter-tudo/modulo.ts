import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 6 do 3.º ano — "Não dá para ter tudo". Texto em `modulo.html`. */
export const aula6: Module = buildModule(
  {
    id: "nao-da-para-ter-tudo",
    title: "Não dá para ter tudo",
    description: "Escolher entre duas coisas.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-escolher-com-5-euros",
        type: "budget-choice",
        title: "O que compras com 5 €?",
        instructions:
          "Tens 5 € para gastar na feira. Escolhe o que queres comprar sem passar dos 5 €. Não dá para levar tudo!",
        config: {
          budgetCents: 500,
          items: [
            { id: "item-livro", label: "Livro de histórias", priceCents: 400 },
            { id: "item-bola", label: "Bola", priceCents: 350 },
            { id: "item-lapis-cor", label: "Caixa de lápis de cor", priceCents: 250 },
            { id: "item-gelado", label: "Gelado", priceCents: 200 },
            { id: "item-cromos", label: "Pacote de cromos", priceCents: 100 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Tens 3 €. Um gelado custa 2 € e um pacote de cromos custa 2 €. O que acontece?",
        options: [
          { id: "opt-a", label: "Dá para comprar os dois" },
          { id: "opt-b", label: "Só dá para um: tenho de escolher" },
          { id: "opt-c", label: "Não dá para comprar nenhum" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Os dois juntos custam 4 €, e só tens 3 €. Tens de escolher um.",
      },
      {
        id: "pergunta-6-2",
        type: "multiple-choice",
        prompt: "O que acontece à coisa que não escolheste?",
        options: [
          { id: "opt-a", label: "Desaparece para sempre" },
          { id: "opt-b", label: "Pode ficar para outro dia" },
          { id: "opt-c", label: "Fica de graça" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Podes deixá-la para outra vez ou começar a juntar dinheiro para ela.",
      },
      {
        id: "pergunta-6-3",
        type: "true-false",
        prompt: "Os adultos também têm de escolher, porque o dinheiro deles também não chega para tudo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Toda a gente tem de fazer escolhas com o dinheiro que tem.",
      },
    ],
  },
  moduloHtml,
);
