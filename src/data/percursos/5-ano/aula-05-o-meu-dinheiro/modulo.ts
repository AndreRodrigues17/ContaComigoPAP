import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 5.º ano — "O meu dinheiro". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "o-meu-dinheiro",
    title: "O meu dinheiro",
    description: "Semanada, prendas e pequenas tarefas.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-regular-ou-ocasional",
        type: "classify",
        title: "Regular ou ocasional?",
        instructions: "Diz se cada receita chega sempre, de forma regular, ou só de vez em quando.",
        config: {
          categories: [
            { id: "regular", label: "Regular" },
            { id: "ocasional", label: "Ocasional" },
          ],
          items: [
            { id: "item-mesada", label: "Mesada de 20 € no início de cada mês", correctCategoryId: "regular" },
            { id: "item-aniversario", label: "Dinheiro recebido no aniversário", correctCategoryId: "ocasional" },
            { id: "item-semanada", label: "Semanada de 5 € todos os sábados", correctCategoryId: "regular" },
            { id: "item-venda", label: "Venda de livros usados numa feira", correctCategoryId: "ocasional" },
            { id: "item-vizinha", label: "Ajudar uma vizinha a mudar de casa, uma vez", correctCategoryId: "ocasional" },
            { id: "item-natal", label: "Prenda de Natal dos avós", correctCategoryId: "ocasional" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Com que receitas deves contar para planear o dia a dia?",
        options: [
          { id: "opt-a", label: "Com as regulares, como a mesada" },
          { id: "opt-b", label: "Com as prendas que talvez recebas" },
          { id: "opt-c", label: "Com dinheiro que ainda não sabes se vais ter" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! As receitas regulares são as únicas que sabes que vão chegar.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Recebes 5 € de semanada. Quanto recebes em 4 semanas?",
        options: [
          { id: "opt-a", label: "9 €" },
          { id: "opt-b", label: "20 €" },
          { id: "opt-c", label: "25 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! 4 vezes 5 € dá 20 €.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Uma prenda de anos em dinheiro é uma boa oportunidade para poupar.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Verdadeiro! Como é uma receita a mais, podes guardá-la para um objetivo.",
      },
    ],
  },
  moduloHtml,
);
