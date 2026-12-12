import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 7.º ano — "Inflação e juro real". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "inflacao-e-juro-real",
    title: "Inflação e juro real",
    description: "Será que a poupança ganha aos preços?",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-cesto-dez-anos",
        type: "price-change",
        title: "Os 100 € da gaveta",
        instructions:
          "A avó Emília guardou 100 € numa gaveta em 2016. Compara o mesmo cesto de compras nos dois anos (preços de exemplo) e vê quantos cestos consegue pagar.",
        config: {
          yearThen: 2016,
          yearNow: 2026,
          products: [
            { id: "azeite", label: "Azeite (1 garrafa)", priceThenCents: 450, priceNowCents: 680 },
            { id: "arroz", label: "Arroz (2 kg)", priceThenCents: 180, priceNowCents: 250 },
            { id: "peixe", label: "Peixe (1 kg)", priceThenCents: 870, priceNowCents: 1020 },
            { id: "fruta", label: "Fruta (3 kg)", priceThenCents: 500, priceNowCents: 550 },
          ],
          fixedAmountCents: 10000,
        },
      },
      {
        id: "atividade-ganhou-ou-perdeu",
        type: "classify",
        title: "Ganhou ou perdeu poder de compra?",
        instructions: "Faz a conta TANL − inflação (ou aumento − inflação) e escolhe a resposta.",
        config: {
          categories: [
            { id: "ganhou", label: "Ganhou" },
            { id: "igual", label: "Ficou igual" },
            { id: "perdeu", label: "Perdeu" },
          ],
          items: [
            { id: "item-3-2", label: "TANL de 3% e inflação de 2%", correctCategoryId: "ganhou" },
            { id: "item-1-4", label: "TANL de 1% e inflação de 4%", correctCategoryId: "perdeu" },
            { id: "item-gaveta", label: "Dinheiro na gaveta e inflação de 2%", correctCategoryId: "perdeu" },
            { id: "item-2-2", label: "TANL de 2% e inflação de 2%", correctCategoryId: "igual" },
            { id: "item-salario", label: "Salário sobe 5% e inflação de 3%", correctCategoryId: "ganhou" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "A TANL é 1,8% e a inflação é 2,3%. Qual é o juro real, aproximadamente?",
        options: [
          { id: "opt-a", label: "−0,5%" },
          { id: "opt-b", label: "0,5%" },
          { id: "opt-c", label: "4,1%" },
        ],
        correctOptionId: "opt-a",
        explanation: "1,8 − 2,3 = −0,5. O dinheiro perdeu poder de compra.",
      },
      {
        id: "pergunta-11-2",
        type: "multiple-choice",
        prompt: "Com uma inflação de 4%, quanto passa a custar, em média, o que custava 50 €?",
        options: [
          { id: "opt-a", label: "50,40 €" },
          { id: "opt-b", label: "52 €" },
          { id: "opt-c", label: "54 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "4% de 50 € são 50 × 0,04 = 2 €, e 50 € + 2 € = 52 €.",
      },
      {
        id: "pergunta-11-3",
        type: "true-false",
        prompt: "Se tens mais euros do que há um ano, consegues sempre comprar mais coisas.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Se os preços subiram mais do que o teu dinheiro, compras menos.",
      },
    ],
  },
  moduloHtml,
);
