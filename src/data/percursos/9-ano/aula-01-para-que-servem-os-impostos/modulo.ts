import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 do 9.º ano — "Para que servem os impostos". Texto em `modulo.html`. */
export const aula1: Module = buildModule(
  {
    id: "para-que-servem-os-impostos",
    title: "Para que servem os impostos",
    description: "O Estado, os serviços públicos e o Orçamento do Estado.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-entra-ou-sai-do-estado",
        type: "classify",
        title: "Entra ou sai do Orçamento do Estado?",
        instructions: "Diz se é dinheiro que o Estado recebe ou que gasta.",
        config: {
          categories: [
            { id: "recebe", label: "Recebe" },
            { id: "gasta", label: "Gasta" },
          ],
          items: [
            { id: "item-professores", label: "Salários dos professores", correctCategoryId: "gasta" },
            { id: "item-iva", label: "IVA das compras", correctCategoryId: "recebe" },
            { id: "item-bolsas", label: "Bolsas de estudo", correctCategoryId: "gasta" },
            { id: "item-empresas", label: "Impostos sobre o lucro das empresas", correctCategoryId: "recebe" },
            { id: "item-juros", label: "Juros da dívida pública", correctCategoryId: "gasta" },
            { id: "item-cartao", label: "Taxas pagas para renovar documentos", correctCategoryId: "recebe" },
          ],
        },
      },
      {
        id: "atividade-o-teu-orcamento-do-estado",
        type: "budget-planner",
        title: "O teu Orçamento do Estado",
        instructions:
          "Tens 20 € de impostos para repartir, e os máximos somam mais do que isso. Escolhe onde pões mais e onde pões menos. Não há uma resposta certa: pensa no que deixas de fazer.",
        config: {
          totalCents: 2000,
          categories: [
            { id: "saude", label: "Saúde", maxCents: 800 },
            { id: "educacao", label: "Educação", maxCents: 800 },
            { id: "apoios", label: "Pensões e apoios sociais", maxCents: 800 },
            { id: "seguranca", label: "Polícia e tribunais", maxCents: 500 },
            { id: "transportes", label: "Estradas e transportes", maxCents: 500 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Quem vota o Orçamento do Estado?",
        options: [
          { id: "opt-a", label: "O Banco de Portugal" },
          { id: "opt-b", label: "As câmaras municipais" },
          { id: "opt-c", label: "A Assembleia da República" },
        ],
        correctOptionId: "opt-c",
        explanation: "O Governo prepara a proposta e os deputados discutem-na e votam-na.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt: "Um país recebe 100 mil milhões de euros e gasta 103 mil milhões. O que aconteceu?",
        options: [
          { id: "opt-a", label: "Teve um défice de 3 mil milhões" },
          { id: "opt-b", label: "Teve um excedente de 3 mil milhões" },
          { id: "opt-c", label: "Teve as contas equilibradas" },
        ],
        correctOptionId: "opt-a",
        explanation: "Gastou mais do que recebeu: 103 − 100 = 3. Tem de pedir esse dinheiro emprestado.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "Uma taxa paga-se em troca de um serviço concreto.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. É o que a distingue de um imposto.",
      },
    ],
  },
  moduloHtml,
);
