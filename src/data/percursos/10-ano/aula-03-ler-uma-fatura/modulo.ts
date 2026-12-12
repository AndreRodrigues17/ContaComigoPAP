import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 10.º ano — "Ler uma fatura". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "ler-uma-fatura",
    title: "Ler uma fatura",
    description: "Luz, água, gás e internet.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-fatura-do-helder",
        type: "match-pairs",
        title: "Faz as contas da luz",
        instructions:
          "Em 30 dias, o Hélder pagou 0,25 € por dia de potência e gastou 200 kWh a 0,15 € cada (valores de exemplo, antes de impostos). Liga cada pergunta ao valor.",
        config: {
          pairs: [
            { id: "par-fixa", term: "Parte fixa (potência)", definition: "7,50 €" },
            { id: "par-energia", term: "Parte variável (energia)", definition: "30 €" },
            { id: "par-total", term: "Total antes de impostos", definition: "37,50 €" },
            { id: "par-menos", term: "Poupança se gastar menos 40 kWh", definition: "6 €" },
          ],
        },
      },
      {
        id: "atividade-fixo-ou-consumo",
        type: "classify",
        title: "Fixo ou consumo?",
        instructions: "Diz que partes pagas sempre e que partes podes baixar se gastares menos.",
        config: {
          categories: [
            { id: "fixo", label: "Paga-se sempre" },
            { id: "consumo", label: "Depende do consumo" },
          ],
          items: [
            { id: "item-potencia", label: "Potência contratada da eletricidade", correctCategoryId: "fixo" },
            { id: "item-kwh", label: "Os kWh de eletricidade", correctCategoryId: "consumo" },
            { id: "item-m3", label: "Os m³ de água", correctCategoryId: "consumo" },
            { id: "item-internet", label: "A mensalidade da internet", correctCategoryId: "fixo" },
            { id: "item-gas", label: "O gás do esquentador", correctCategoryId: "consumo" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Gastaste 180 kWh a 0,15 € cada. Quanto custou a energia, antes de impostos?",
        options: [
          { id: "opt-a", label: "27 €" },
          { id: "opt-b", label: "18 €" },
          { id: "opt-c", label: "12 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "180 × 0,15 € = 27 €. Falta ainda somar a potência.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "A fatura diz \"consumo estimado\". O que deves fazer?",
        options: [
          { id: "opt-a", label: "Não pagar" },
          { id: "opt-b", label: "Mudar de casa" },
          { id: "opt-c", label: "Comunicar a leitura do contador" },
        ],
        correctOptionId: "opt-c",
        explanation: "Com a leitura real pagas o que gastaste e evitas um acerto grande.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Se fores um mês de férias e não gastares luz, a fatura é zero.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A potência contratada paga-se mesmo sem consumo.",
      },
    ],
  },
  moduloHtml,
);
