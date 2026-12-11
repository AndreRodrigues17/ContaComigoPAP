import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 3.º ano — "E se acontecer um imprevisto?". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "e-se-acontecer-um-imprevisto",
    title: "E se acontecer um imprevisto?",
    description: "Guardar um pouco para surpresas.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-imprevisto-ou-planeado",
        type: "classify",
        title: "Imprevisto ou planeado?",
        instructions: "Para cada situação, decide se é um imprevisto ou uma coisa que já sabíamos que ia acontecer.",
        config: {
          categories: [
            { id: "imprevisto", label: "Imprevisto" },
            { id: "planeado", label: "Planeado" },
          ],
          items: [
            { id: "item-estojo-partido", label: "O estojo partiu-se", correctCategoryId: "imprevisto" },
            { id: "item-aniversario", label: "O aniversário de um amigo", correctCategoryId: "planeado" },
            { id: "item-passe", label: "Perdi o passe do autocarro", correctCategoryId: "imprevisto" },
            { id: "item-visita", label: "A visita de estudo marcada para maio", correctCategoryId: "planeado" },
            { id: "item-bola-furada", label: "A bola furou", correctCategoryId: "imprevisto" },
            { id: "item-feira-livro", label: "A feira do livro da escola", correctCategoryId: "planeado" },
          ],
        },
      },
      {
        id: "atividade-dividir-com-imprevistos",
        type: "split-allowance",
        title: "Uma parte para surpresas",
        instructions:
          "Recebeste 8 €. Divide-os entre gastar, guardar para um objetivo e guardar para imprevistos. O total tem de dar exatamente 8 €.",
        config: {
          totalCents: 800,
          parts: [
            { id: "gastar", label: "Gastar" },
            { id: "objetivo", label: "Guardar para um objetivo" },
            { id: "imprevistos", label: "Guardar para imprevistos" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Qual destas situações é um imprevisto?",
        options: [
          { id: "opt-a", label: "O Natal" },
          { id: "opt-b", label: "Os óculos partiram-se" },
          { id: "opt-c", label: "O dia de anos da mãe" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Ninguém estava à espera de que os óculos se partissem.",
      },
      {
        id: "pergunta-15-2",
        type: "true-false",
        prompt: "O dinheiro guardado para imprevistos pode ser gasto num brinquedo novo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Esse dinheiro fica guardado só para quando acontecer uma surpresa.",
      },
      {
        id: "pergunta-15-3",
        type: "multiple-choice",
        prompt: "Porque é bom ter dinheiro guardado para imprevistos?",
        options: [
          { id: "opt-a", label: "Para resolver uma surpresa sem ficar aflito" },
          { id: "opt-b", label: "Para gastar mais nos fins de semana" },
          { id: "opt-c", label: "Não é preciso, os imprevistos nunca acontecem" },
        ],
        correctOptionId: "opt-a",
        explanation: "Isso mesmo! Quando o imprevisto acontece, o dinheiro já está lá à tua espera.",
      },
    ],
  },
  moduloHtml,
);
