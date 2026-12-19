import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 10.º ano — "Mudar de fornecedor". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "mudar-de-fornecedor",
    title: "Mudar de fornecedor",
    description: "Comparar tarifários.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tarifario-do-ano",
        type: "match-pairs",
        title: "Quanto custa o ano inteiro?",
        instructions: "Calcula quanto se paga em 12 meses com cada tarifário e liga-o ao total. Depois vê qual é o mais barato.",
        config: {
          pairs: [
            { id: "par-fixo", term: "45 € por mês, sempre igual", definition: "540 €" },
            { id: "par-promo", term: "30 € nos primeiros 3 meses, depois 52 €", definition: "558 €" },
            { id: "par-oferta", term: "49 € por mês, com 60 € de desconto no ano", definition: "528 €" },
            { id: "par-seis", term: "40 € durante 6 meses, depois 55 €", definition: "570 €" },
          ],
        },
      },
      {
        id: "atividade-boa-ideia-ou-armadilha",
        type: "classify",
        title: "Boa ideia ou erro?",
        instructions: "A família Quaresma quer mudar de fornecedor de eletricidade. Avalia cada atitude.",
        config: {
          categories: [
            { id: "boa", label: "Boa ideia" },
            { id: "erro", label: "Erro" },
          ],
          items: [
            { id: "item-simulador", label: "Usar o simulador da ERSE com o consumo do ano", correctCategoryId: "boa" },
            { id: "item-desconto", label: "Escolher a empresa com o desconto maior, sem ver o preço final", correctCategoryId: "erro" },
            { id: "item-fidelizacao", label: "Confirmar se há fidelização no contrato atual", correctCategoryId: "boa" },
            { id: "item-porta", label: "Deixar um vendedor fotografar a fatura", correctCategoryId: "erro" },
            { id: "item-prazo", label: "Ver quanto tempo dura a promoção", correctCategoryId: "boa" },
            { id: "item-medo", label: "Ficar como está, com medo de ficar sem luz na mudança", correctCategoryId: "erro" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Pagas 62 € por mês e encontras uma oferta de 55 €. Quanto poupas num ano?",
        options: [
          { id: "opt-a", label: "7 €" },
          { id: "opt-b", label: "84 €" },
          { id: "opt-c", label: "55 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "São 7 € por mês, e 7 × 12 = 84 €.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "Batem-te à porta e pedem para ver a fatura da luz. O que fazes?",
        options: [
          { id: "opt-a", label: "Mostras, porque é só para confirmar" },
          { id: "opt-b", label: "Deixas fotografar, mas não assinas" },
          { id: "opt-c", label: "Não mostras e ligas tu para a empresa, se precisares" },
        ],
        correctOptionId: "opt-c",
        explanation: "Com os dados da fatura podem fazer um contrato em teu nome.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "Em condições normais, mudar de fornecedor deixa a casa sem luz durante uns dias.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. É um processo administrativo, e a eletricidade continua a chegar pelos mesmos cabos.",
      },
    ],
  },
  moduloHtml,
);
