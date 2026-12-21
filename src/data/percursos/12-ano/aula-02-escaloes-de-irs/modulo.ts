import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 12.º ano — "Escalões de IRS". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "escaloes-de-irs",
    title: "Escalões de IRS",
    description: "Taxa marginal e taxa média.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-encher-os-baldes",
        type: "match-pairs",
        title: "Enche os baldes",
        instructions:
          "Usa estes escalões simplificados: 12% até 8000 €, 15% daí até 12 000 € e 20% acima disso. Calcula o imposto de cada rendimento coletável e liga-o ao valor.",
        config: {
          pairs: [
            { id: "par-8", term: "Coletável de 8000 €", definition: "960 €" },
            { id: "par-10", term: "Coletável de 10 000 €", definition: "1260 €" },
            { id: "par-12", term: "Coletável de 12 000 €", definition: "1560 €" },
            { id: "par-20", term: "Coletável de 20 000 €", definition: "3160 €" },
          ],
        },
      },
      {
        id: "atividade-marginal-ou-media",
        type: "classify",
        title: "Marginal ou média?",
        instructions: "Diz de que taxa fala cada frase.",
        config: {
          categories: [
            { id: "marginal", label: "Taxa marginal" },
            { id: "media", label: "Taxa média" },
          ],
          items: [
            { id: "item-proximo", label: "Quanto pago pelo próximo euro que ganhar", correctCategoryId: "marginal" },
            { id: "item-dividir", label: "Imposto total a dividir pelo rendimento coletável", correctCategoryId: "media" },
            { id: "item-escalao", label: "A taxa do escalão mais alto em que toco", correctCategoryId: "marginal" },
            { id: "item-mesmo", label: "A parte do rendimento coletável que vai mesmo para imposto", correctCategoryId: "media" },
            { id: "item-extra", label: "Ajuda a calcular quanto me fica de um aumento", correctCategoryId: "marginal" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Passaste o limite de um escalão em 200 €. O que paga a taxa nova?",
        options: [
          { id: "opt-a", label: "Todo o rendimento" },
          { id: "opt-b", label: "Metade do rendimento" },
          { id: "opt-c", label: "Só os 200 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "O resto continua nos baldes de baixo, com as taxas de antes.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Alguém tem 20 000 € de coletável e paga 3000 € de IRS. Qual é a taxa média?",
        options: [
          { id: "opt-a", label: "15%" },
          { id: "opt-b", label: "20%" },
          { id: "opt-c", label: "30%" },
        ],
        correctOptionId: "opt-a",
        explanation: "3000 ÷ 20 000 = 0,15, ou seja, 15%.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "Um aumento que te faz subir de escalão pode deixar-te com menos dinheiro por causa do IRS do ano.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Só a parte acima do limite paga mais, e nunca paga 100%.",
      },
    ],
  },
  moduloHtml,
);
