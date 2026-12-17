import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 8 do 8.º ano — "Quem vigia os mercados". Texto em `modulo.html`. */
export const aula8: Module = buildModule(
  {
    id: "quem-vigia-os-mercados",
    title: "Quem vigia os mercados",
    description: "Banco de Portugal, CMVM, ASF e Portal do Consumidor.",
    order: 8,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-a-quem-recorrer",
        type: "classify",
        title: "A quem recorres?",
        instructions: "Escolhe a entidade que vigia cada assunto.",
        config: {
          categories: [
            { id: "bdp", label: "Banco de Portugal" },
            { id: "cmvm", label: "CMVM" },
            { id: "asf", label: "ASF" },
          ],
          items: [
            { id: "item-comissao", label: "O banco cobrou uma comissão que não está no preçário", correctCategoryId: "bdp" },
            { id: "item-carro", label: "Dúvida sobre o seguro do carro", correctCategoryId: "asf" },
            { id: "item-acoes", label: "Uma empresa vende ações e não sabes se está registada", correctCategoryId: "cmvm" },
            { id: "item-credito", label: "Uma empresa oferece crédito e não sabes se está autorizada", correctCategoryId: "bdp" },
            { id: "item-fundo", label: "Dúvida sobre um fundo de investimento", correctCategoryId: "cmvm" },
            { id: "item-pensoes", label: "Dúvida sobre um fundo de pensões", correctCategoryId: "asf" },
          ],
        },
      },
      {
        id: "atividade-outras-entidades",
        type: "match-pairs",
        title: "E fora dos bancos?",
        instructions: "Liga cada nome ao que faz.",
        config: {
          pairs: [
            { id: "par-portal", term: "Portal do Consumidor", definition: "Explica os teus direitos quando compras" },
            { id: "par-asae", term: "ASAE", definition: "Fiscaliza lojas e restaurantes" },
            { id: "par-anacom", term: "ANACOM", definition: "Vigia as telecomunicações" },
            { id: "par-livro", term: "Livro de Reclamações Eletrónico", definition: "Serve para apresentar uma queixa pela internet" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-8-1",
        type: "multiple-choice",
        prompt: "Um site promete crédito rápido se pagares 40 € adiantados. O que fazes primeiro?",
        options: [
          { id: "opt-a", label: "Vejo se está autorizado no site do Banco de Portugal" },
          { id: "opt-b", label: "Pago, porque 40 € é pouco" },
          { id: "opt-c", label: "Partilho com amigos" },
        ],
        correctOptionId: "opt-a",
        explanation: "Só empresas autorizadas podem dar crédito. Pedir dinheiro adiantado é um sinal de burla.",
      },
      {
        id: "pergunta-8-2",
        type: "multiple-choice",
        prompt: "Quem vigia a bolsa e os fundos de investimento?",
        options: [
          { id: "opt-a", label: "A ASF" },
          { id: "opt-b", label: "A ASAE" },
          { id: "opt-c", label: "A CMVM" },
        ],
        correctOptionId: "opt-c",
        explanation: "CMVM quer dizer Comissão do Mercado de Valores Mobiliários.",
      },
      {
        id: "pergunta-8-3",
        type: "true-false",
        prompt: "Se uma empresa está registada na CMVM, tens a certeza de ganhar dinheiro com ela.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O registo mostra que cumpre regras, mas qualquer investimento pode perder valor.",
      },
    ],
  },
  moduloHtml,
);
