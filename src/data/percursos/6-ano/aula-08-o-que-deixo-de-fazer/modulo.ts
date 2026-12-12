import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 6.º ano — "O que deixo de fazer". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "o-que-deixo-de-fazer",
    title: "O que deixo de fazer",
    description: "Custo de oportunidade.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-custo-de-oportunidade",
        type: "match-pairs",
        title: "Qual foi o custo de oportunidade?",
        instructions: "Liga cada escolha àquilo de que a pessoa abdicou.",
        config: {
          pairs: [
            { id: "par-cinema", term: "A Carolina gastou 10 € no cinema", definition: "Ficou sem o livro que queria" },
            { id: "par-gomas", term: "O Lourenço gasta 3 € por semana em gomas", definition: "Atrasa a compra da bicicleta" },
            { id: "par-consola", term: "O Miguel jogou consola o sábado todo", definition: "Perdeu o futebol com os amigos" },
            { id: "par-poupar", term: "A Inês guardou a mesada no mealheiro", definition: "Não foi ao centro comercial com as amigas" },
          ],
        },
      },
      {
        id: "atividade-escolher-com-10",
        type: "budget-choice",
        title: "O que fazes com 10 €?",
        instructions:
          "Tens 10 €. Escolhe o que queres fazer com eles, sem passar do valor. Repara no que fica de fora: é o teu custo de oportunidade.",
        config: {
          budgetCents: 1000,
          items: [
            { id: "escolha-cinema", label: "Bilhete de cinema", priceCents: 700 },
            { id: "escolha-livro", label: "Livro", priceCents: 900 },
            { id: "escolha-gelado", label: "Gelado com amigos", priceCents: 300 },
            { id: "escolha-mealheiro", label: "Pôr no mealheiro para a bicicleta", priceCents: 500 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "O que é o custo de oportunidade?",
        options: [
          { id: "opt-a", label: "A melhor alternativa de que abdicas quando escolhes" },
          { id: "opt-b", label: "O preço com desconto" },
          { id: "opt-c", label: "Um imposto sobre as compras" },
        ],
        correctOptionId: "opt-a",
        explanation: "É aquilo que deixas de fazer por teres escolhido outra coisa.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Gastas 3 € por semana em gomas. Quanto gastas em 10 semanas?",
        options: [
          { id: "opt-a", label: "13 €" },
          { id: "opt-b", label: "30 €" },
          { id: "opt-c", label: "300 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "10 vezes 3 € dá 30 €, dinheiro que podia ir para outra coisa.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "O custo de oportunidade só existe quando gastamos dinheiro, nunca com o tempo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Quando usamos o tempo numa coisa, também deixamos de o usar noutra.",
      },
    ],
  },
  moduloHtml,
);
