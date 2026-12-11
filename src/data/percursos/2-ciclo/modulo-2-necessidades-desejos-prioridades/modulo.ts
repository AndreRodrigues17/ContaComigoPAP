import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Módulo 2 do 2.º Ciclo — "Necessidades, desejos e prioridades". */
export const modulo2: Module = buildModule(
  {
    id: "necessidades-desejos-prioridades",
    title: "Necessidades, desejos e prioridades",
    description: "Aprende a ordenar o que é mais importante quando o dinheiro é limitado.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-ordenar-prioridades",
        type: "priority-order",
        title: "Ordena por prioridade",
        instructions:
          "Usa os botões ↑ e ↓ para ordenares estas situações da mais urgente/importante para a menos urgente.",
        config: {
          items: [
            { id: "item-comida", label: "Comprar comida para a semana" },
            { id: "item-material-escolar", label: "Comprar material escolar obrigatório" },
            { id: "item-consertar-telemovel", label: "Consertar o telemóvel partido (precisas dele para a escola)" },
            { id: "item-roupa-quebrada", label: "Comprar roupa porque a antiga já não serve" },
            { id: "item-excursao", label: "Poupar para a excursão da escola" },
            { id: "item-jogo-video", label: "Comprar um jogo de vídeo novo" },
            { id: "item-doces", label: "Comprar doces" },
            { id: "item-boneco-colecao", label: "Comprar um boneco de coleção" },
          ],
          referenceOrder: [
            "item-comida",
            "item-material-escolar",
            "item-consertar-telemovel",
            "item-roupa-quebrada",
            "item-excursao",
            "item-jogo-video",
            "item-doces",
            "item-boneco-colecao",
          ],
          explanation:
            "As necessidades básicas (comida, material escolar, roupa que faz falta) vêm primeiro, seguidas de coisas importantes mas menos urgentes (excursão), e só depois os desejos (jogos, doces, coleções).",
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "O que significa \"custo de oportunidade\"?",
        options: [
          { id: "opt-a", label: "O preço de uma oportunidade de emprego" },
          { id: "opt-b", label: "Se escolho uma coisa, deixo de poder comprar outra" },
          { id: "opt-c", label: "O custo de guardar dinheiro no banco" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! Escolher uma coisa significa muitas vezes deixar de poder comprar outra ao mesmo tempo.",
      },
      {
        id: "pergunta-2-2",
        type: "true-false",
        prompt: "Consertar um telemóvel partido que usas para falar com a família é mais urgente do que comprar um jogo novo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Um telemóvel necessário para comunicar tem mais prioridade do que um desejo como um jogo.",
      },
      {
        id: "pergunta-2-3",
        type: "multiple-choice",
        prompt: "Tens 30 € e queres ir à excursão (30 €) e comprar um jogo (25 €). O que faz mais sentido?",
        options: [
          { id: "opt-a", label: "Priorizar a excursão, uma experiência única" },
          { id: "opt-b", label: "Comprar sempre o jogo primeiro" },
          { id: "opt-c", label: "Não decidir e gastar tudo sem pensar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Muito bem! Quando há de escolher, vale a pena pensar no que traz mais valor a longo prazo.",
      },
    ],
  },
  moduloHtml,
);
