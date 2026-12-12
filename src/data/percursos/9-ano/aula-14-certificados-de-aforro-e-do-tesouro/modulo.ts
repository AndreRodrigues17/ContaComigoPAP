import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 9.º ano — "Certificados de Aforro e do Tesouro". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "certificados-de-aforro-e-do-tesouro",
    title: "Certificados de Aforro e do Tesouro",
    description: "Emprestar ao Estado com pouco risco.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-aforro-ou-tesouro",
        type: "classify",
        title: "Aforro, Tesouro ou os dois?",
        instructions: "Diz a que certificados pertence cada característica.",
        config: {
          categories: [
            { id: "aforro", label: "Aforro" },
            { id: "tesouro", label: "Tesouro" },
            { id: "ambos", label: "Os dois" },
          ],
          items: [
            { id: "item-euribor", label: "A taxa segue a Euribor", correctCategoryId: "aforro" },
            { id: "item-fixas", label: "As taxas são fixas e sobem com os anos", correctCategoryId: "tesouro" },
            { id: "item-estado", label: "É um empréstimo ao Estado", correctCategoryId: "ambos" },
            { id: "item-capital", label: "Os juros juntam-se ao capital", correctCategoryId: "aforro" },
            { id: "item-conta", label: "Os juros são pagos na conta todos os anos", correctCategoryId: "tesouro" },
            { id: "item-irs", label: "Os juros pagam 28% de IRS", correctCategoryId: "ambos" },
          ],
        },
      },
      {
        id: "atividade-juros-a-serio",
        type: "match-pairs",
        title: "Quanto rendem a sério?",
        instructions:
          "O Ivo tem 4000 € em certificados durante um ano, a uma taxa de exemplo de 2,5%. Os preços subiram 2% nesse ano. Liga cada conta ao valor.",
        config: {
          pairs: [
            { id: "par-brutos", term: "Juros antes do imposto", definition: "100 €" },
            { id: "par-irs", term: "IRS de 28% sobre os juros", definition: "28 €" },
            { id: "par-liquidos", term: "Juros depois do imposto", definition: "72 €" },
            { id: "par-inflacao", term: "Quanto precisava de ganhar para acompanhar os preços", definition: "80 €" },
            { id: "par-falta", term: "Poder de compra que perdeu", definition: "8 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Queres receber os juros na tua conta todos os anos. Que certificados fazem isso?",
        options: [
          { id: "opt-a", label: "Os Certificados de Aforro" },
          { id: "opt-b", label: "Os Certificados do Tesouro" },
          { id: "opt-c", label: "Nenhum deles" },
        ],
        correctOptionId: "opt-b",
        explanation: "Nos de Aforro, os juros ficam junto do capital até levantares o dinheiro.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Recebeste 200 € de juros. Com IRS de 28%, quanto te fica?",
        options: [
          { id: "opt-a", label: "144 €" },
          { id: "opt-b", label: "172 €" },
          { id: "opt-c", label: "56 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "O imposto é 200 × 0,28 = 56 €, e 200 € − 56 € = 144 €.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Mesmo com a devolução garantida, podes perder poder de compra.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Acontece quando os preços sobem mais do que os juros.",
      },
    ],
  },
  moduloHtml,
);
