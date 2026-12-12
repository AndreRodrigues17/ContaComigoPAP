import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 9.º ano — "Diversificar". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "diversificar",
    title: "Diversificar",
    description: "Não pôr os ovos todos no mesmo cesto.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-um-cesto-ou-tres",
        type: "diversification",
        title: "Um cesto ou três?",
        instructions:
          "A carteira concentrada tem 1000 € em ações de uma só empresa. A diversificada tem 300 € nessas ações, 400 € em obrigações e 300 € num depósito. Compara os três cenários e responde.",
        config: {
          totalInvestedCents: 100000,
          concentratedPortfolio: [
            { id: "acoes", label: "Ações de uma empresa", amountCents: 100000, returnMultiplier: 1 },
          ],
          diversifiedPortfolio: [
            { id: "acoes", label: "Ações de uma empresa", amountCents: 30000, returnMultiplier: 1 },
            { id: "obrigacoes", label: "Obrigações", amountCents: 40000, returnMultiplier: 0.25 },
            { id: "deposito", label: "Depósito", amountCents: 30000, returnMultiplier: 0 },
          ],
          scenarios: [
            { id: "bom", label: "Ano bom", returnPercent: 20 },
            { id: "medio", label: "Ano normal", returnPercent: 4 },
            { id: "mau", label: "Ano mau", returnPercent: -30 },
          ],
        },
      },
      {
        id: "atividade-diversificada-ou-nao",
        type: "classify",
        title: "Está diversificada?",
        instructions: "Olha para cada carteira e decide se os ovos estão em cestos diferentes.",
        config: {
          categories: [
            { id: "sim", label: "Bem diversificada" },
            { id: "nao", label: "Pouco diversificada" },
          ],
          items: [
            { id: "item-avioes", label: "Ações de cinco companhias aéreas", correctCategoryId: "nao" },
            { id: "item-mista", label: "Um depósito, obrigações do Estado e um fundo com empresas de todo o mundo", correctCategoryId: "sim" },
            { id: "item-patrao", label: "Só ações da empresa onde trabalhas", correctCategoryId: "nao" },
            { id: "item-setores", label: "Ações de saúde, energia e alimentação, de vários países, e um depósito", correctCategoryId: "sim" },
            { id: "item-hoteis", label: "Ações de dois hotéis e de uma agência de viagens", correctCategoryId: "nao" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Porque é que ter ações de cinco bancos é pouco diversificado?",
        options: [
          { id: "opt-a", label: "Porque cinco é um número ímpar" },
          { id: "opt-b", label: "Porque os bancos não têm ações" },
          { id: "opt-c", label: "Porque o mesmo problema pode atingir os cinco" },
        ],
        correctOptionId: "opt-c",
        explanation: "São do mesmo setor, e por isso tendem a subir e a descer juntos.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "Tens 600 € em três partes iguais. Uma perde 25%, outra fica igual e a terceira ganha 5%. Quanto tens no fim?",
        options: [
          { id: "opt-a", label: "560 €" },
          { id: "opt-b", label: "450 €" },
          { id: "opt-c", label: "480 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Cada parte tem 200 €. Ficas com 150 € + 200 € + 210 € = 560 €.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Quem diversifica nunca perde dinheiro.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Costuma perder menos, mas numa crise quase tudo pode descer.",
      },
    ],
  },
  moduloHtml,
);
