import type { Tool } from "../types";

/**
 * Dados das ferramentas práticas do ContaComigo (Fase 7).
 * Cada `id` corresponde ao `toolId` usado na rota `/ferramentas/:toolId`
 * (ver `src/data/toolRegistry.tsx`, que liga cada `id` ao seu componente).
 * Os simuladores são independentes dos percursos: não afetam progresso.
 */
export const tools: Tool[] = [
  {
    id: "poupanca",
    title: "Calculadora de poupança",
    description: "Descobre quanto poupar por mês ou quanto tempo demoras a atingir o teu objetivo.",
    status: "available",
    recommendedLevel: "A partir do 2.º Ciclo",
  },
  {
    id: "juros-simples",
    title: "Juros simples",
    description: "Percebe como funcionam os juros simples com a fórmula e uma tabela ano a ano.",
    status: "available",
    recommendedLevel: "A partir do 3.º Ciclo",
  },
  {
    id: "juros-compostos",
    title: "Juros compostos",
    description: "Vê o poder dos juros compostos ao longo do tempo, com entradas mensais e capitalização anual ou mensal.",
    status: "available",
    recommendedLevel: "A partir do Ensino Secundário",
  },
  {
    id: "inflacao",
    title: "Inflação",
    description: "Compreende como a inflação reduz o poder de compra do dinheiro ao longo dos anos.",
    status: "available",
    recommendedLevel: "A partir do 3.º Ciclo",
  },
  {
    id: "orcamento",
    title: "Orçamento",
    description: "Organiza as tuas receitas e despesas e vê o saldo e a taxa de poupança do mês.",
    status: "available",
    recommendedLevel: "A partir do 2.º Ciclo",
    relatedPathIds: ["adultos"],
  },
  {
    id: "credito",
    title: "Crédito",
    description: "Simula a prestação de um crédito, o custo total e a taxa de esforço.",
    status: "available",
    recommendedLevel: "A partir do Ensino Secundário",
    relatedPathIds: ["adultos"],
  },
  {
    id: "investimento",
    title: "Investimento",
    description: "Explora o efeito do tempo, das comissões e da inflação num investimento hipotético.",
    status: "available",
    recommendedLevel: "Adultos",
    relatedPathIds: ["adultos"],
  },
];
