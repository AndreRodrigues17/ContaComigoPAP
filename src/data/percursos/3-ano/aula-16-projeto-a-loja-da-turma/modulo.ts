import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Aula 16 do 3.º ano — "Projeto: a loja da turma". Texto em `modulo.html`.
 * Junta o que foi aprendido no ano: escolher com um orçamento e dar o troco.
 */
export const aula16: Module = buildModule(
  {
    id: "projeto-a-loja-da-turma",
    title: "Projeto: a loja da turma",
    description: "Comprar e vender com dinheiro a fingir.",
    order: 16,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cliente-na-loja",
        type: "budget-choice",
        title: "És o cliente",
        instructions:
          "Tens 5 € a fingir para gastar na loja da turma. Escolhe o que queres comprar sem passar dos 5 €.",
        config: {
          budgetCents: 500,
          items: [
            { id: "produto-pulseira", label: "Pulseira de missangas", priceCents: 300 },
            { id: "produto-postal", label: "Postal desenhado", priceCents: 250 },
            { id: "produto-marcador", label: "Marcador de livros", priceCents: 80 },
            { id: "produto-iman", label: "Íman para o frigorífico", priceCents: 150 },
            { id: "produto-desenho", label: "Desenho emoldurado", priceCents: 200 },
          ],
        },
      },
      {
        id: "atividade-vendedor-troco",
        type: "coins",
        title: "És o vendedor",
        instructions:
          "Uma cliente comprou um íman de 1,50 € e um marcador de 80 cêntimos (2,30 € ao todo) e pagou com 5 €. Junta as moedas do troco.",
        config: {
          targetCents: 270,
          denominationsCents: [10, 20, 50, 100, 200],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-16-1",
        type: "multiple-choice",
        prompt: "Na loja da turma, o que faz o vendedor?",
        options: [
          { id: "opt-a", label: "Diz o preço, recebe o dinheiro e dá o troco" },
          { id: "opt-b", label: "Escolhe o que os clientes compram" },
          { id: "opt-c", label: "Dá os produtos de graça" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! O vendedor trata do preço, do pagamento e do troco.",
      },
      {
        id: "pergunta-16-2",
        type: "multiple-choice",
        prompt: "Tens 5 € e compras uma pulseira de 3 €. Quanto te sobra?",
        options: [
          { id: "opt-a", label: "1 €" },
          { id: "opt-b", label: "2 €" },
          { id: "opt-c", label: "8 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 5 € menos 3 € dá 2 €, que podes guardar.",
      },
      {
        id: "pergunta-16-3",
        type: "true-false",
        prompt: "Mesmo com dinheiro a fingir, vale a pena pensar antes de comprar e confirmar o troco.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! É assim que se treina para quando o dinheiro for a sério.",
      },
    ],
  },
  moduloHtml,
);
