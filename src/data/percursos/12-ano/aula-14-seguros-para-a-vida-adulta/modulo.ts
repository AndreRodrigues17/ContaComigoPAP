import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 12.º ano — "Seguros para a vida adulta". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "seguros-para-a-vida-adulta",
    title: "Seguros para a vida adulta",
    description: "Vida, saúde e multirriscos.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-seguro-paga",
        type: "classify",
        title: "Que seguro ajuda aqui?",
        instructions: "Lê cada situação e escolhe o seguro que pode pagar.",
        config: {
          categories: [
            { id: "multirriscos", label: "Multirriscos" },
            { id: "vida", label: "Vida" },
            { id: "saude", label: "Saúde" },
          ],
          items: [
            { id: "item-cano", label: "A máquina da roupa inundou o vizinho", correctCategoryId: "multirriscos" },
            { id: "item-invalidez", label: "Uma pessoa ficou inválida e ainda devia 90 000 € da casa", correctCategoryId: "vida" },
            { id: "item-consulta", label: "Consulta de dermatologia numa clínica privada", correctCategoryId: "saude" },
            { id: "item-tempestade", label: "Uma tempestade partiu as janelas", correctCategoryId: "multirriscos" },
            { id: "item-filhos", label: "Uma mãe quer proteger os filhos se morrer", correctCategoryId: "vida" },
          ],
        },
      },
      {
        id: "atividade-quanto-paga-a-seguradora",
        type: "match-pairs",
        title: "Quanto paga a seguradora?",
        instructions: "Calcula quanto se recebe, ou se poupa, em cada caso e liga-o ao valor.",
        config: {
          pairs: [
            { id: "par-franquia", term: "Estragos de 2000 €, franquia de 150 €", definition: "Recebe 1850 €" },
            { id: "par-pequeno", term: "Estragos de 90 €, franquia de 150 €", definition: "Recebe 0 €" },
            { id: "par-metade", term: "Casa segura por metade, estragos de 8000 €, sem franquia", definition: "Recebe 4000 €" },
            { id: "par-mudar", term: "Seguro de 35 € por mês trocado por um igual de 25 €", definition: "Poupa 120 € por ano" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Vives numa casa arrendada. O que faz mais sentido segurares?",
        options: [
          { id: "opt-a", label: "O recheio, porque as coisas são tuas" },
          { id: "opt-b", label: "As paredes do prédio" },
          { id: "opt-c", label: "Nada, o senhorio paga-te tudo" },
        ],
        correctOptionId: "opt-a",
        explanation: "O edifício é do senhorio. Se houver um incêndio, o teu computador é contigo.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Em qual destes casos é que um seguro é mais importante?",
        options: [
          { id: "opt-a", label: "Capa de telemóvel que pode partir" },
          { id: "opt-b", label: "Incêndio que pode destruir a casa" },
          { id: "opt-c", label: "Bilhete de cinema que podes perder" },
        ],
        correctOptionId: "opt-b",
        explanation: "É raro, mas ninguém consegue pagá-lo do próprio bolso.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Tens de fazer o seguro do crédito à habitação na seguradora do teu banco.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Podes escolher outra, com as coberturas que o banco pede. Confirma o efeito no spread.",
      },
    ],
  },
  moduloHtml,
);
