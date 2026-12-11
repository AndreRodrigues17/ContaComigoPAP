import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 6 do 3.º Ciclo — "Planear o futuro financeiro".
 * Última paragem do percurso: nova atividade "goals-plan" (3 objetivos,
 * curto/médio/longo prazo) e perguntas de revisão de todo o 3.º Ciclo,
 * com conclusão especial de fim de percurso (já incluída no modulo.html).
 */
export const modulo6: Module = buildModule(
  {
    id: "planear-o-futuro-financeiro",
    title: "Planear o futuro financeiro",
    description: "Cria um plano com objetivos de curto, médio e longo prazo, juntando tudo o que aprendeste.",
    order: 6,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-plano-objetivos",
        type: "goals-plan",
        title: "O plano da Carolina",
        instructions:
          "Para cada objetivo, calcula quanto é preciso poupar por mês (valor do objetivo a dividir pelo número de meses).",
        config: {
          goals: [
            { id: "objetivo-livro", term: "curto", label: "Livro novo", targetCents: 2000, months: 2 },
            { id: "objetivo-telemovel", term: "medio", label: "Telemóvel", targetCents: 12000, months: 6 },
            { id: "objetivo-viagem", term: "longo", label: "Viagem de finalistas", targetCents: 60000, months: 24 },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-6-1",
        type: "multiple-choice",
        prompt: "Para que serve um fundo de emergência?",
        options: [
          { id: "opt-a", label: "Para gastar em compras por impulso" },
          { id: "opt-b", label: "Para lidar com imprevistos sem recorrer a crédito" },
          { id: "opt-c", label: "Para pagar juros ao banco" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! O fundo de emergência ajuda a lidar com imprevistos sem precisar de crédito.",
      },
      {
        id: "pergunta-6-2",
        type: "true-false",
        prompt: "Guardar 10 € todos os meses durante um ano é um exemplo de poupança regular.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "Exato! Poupar valores pequenos, mas regularmente, é uma estratégia eficaz.",
      },
      {
        id: "pergunta-6-3",
        type: "multiple-choice",
        prompt: "Qual destes é um exemplo de objetivo de longo prazo?",
        options: [
          { id: "opt-a", label: "Comprar um lanche esta semana" },
          { id: "opt-b", label: "Poupar para uma viagem daqui a 2 anos" },
          { id: "opt-c", label: "Pagar o passe deste mês" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! Objetivos de longo prazo demoram vários anos a atingir.",
      },
      {
        id: "pergunta-6-4",
        type: "multiple-choice",
        prompt: "Revendo o percurso: porque é que dinheiro parado, sem juros, pode perder valor com o tempo?",
        options: [
          { id: "opt-a", label: "Por causa da inflação, que faz os preços subirem" },
          { id: "opt-b", label: "Porque as notas se estragam fisicamente" },
          { id: "opt-c", label: "Isso nunca acontece" },
        ],
        correctOptionId: "opt-a",
        explanation:
          "Exato! Se os preços sobem (inflação) e o dinheiro não rende juros, o poder de compra desse dinheiro diminui.",
      },
    ],
  },
  moduloHtml,
);
