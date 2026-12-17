import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 8.º ano — "Como se forma um preço". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "como-se-forma-um-preco",
    title: "Como se forma um preço",
    description: "Custo, margem e IVA.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-desmontar-o-preco",
        type: "match-pairs",
        title: "Desmonta o preço da mochila",
        instructions:
          "Uma loja compra uma mochila por 20 €, junta 50% de margem e depois 23% de IVA. Liga cada parte ao valor certo.",
        config: {
          pairs: [
            { id: "par-custo", term: "Custo", definition: "20 €" },
            { id: "par-margem", term: "Margem", definition: "10 €" },
            { id: "par-sem-iva", term: "Preço antes do IVA", definition: "30 €" },
            { id: "par-iva", term: "IVA", definition: "6,90 €" },
            { id: "par-final", term: "Preço na etiqueta", definition: "36,90 €" },
          ],
        },
      },
      {
        id: "atividade-sobe-ou-desce",
        type: "classify",
        title: "O preço tende a subir ou a descer?",
        instructions: "Pensa no que cada situação faz ao preço.",
        config: {
          categories: [
            { id: "subir", label: "Subir" },
            { id: "descer", label: "Descer" },
          ],
          items: [
            { id: "item-algodao", label: "O algodão ficou mais caro", correctCategoryId: "subir" },
            { id: "item-concorrente", label: "Abriu outra loja igual na mesma rua", correctCategoryId: "descer" },
            { id: "item-sobras", label: "Sobraram muitos casacos no fim do inverno", correctCategoryId: "descer" },
            { id: "item-esgotado", label: "Toda a gente quer o jogo e há poucos", correctCategoryId: "subir" },
            { id: "item-maquina", label: "Uma máquina nova faz o produto com menos custos", correctCategoryId: "descer" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "Um produto custa 50 € à loja, que junta 30% de margem. Qual é o preço antes do IVA?",
        options: [
          { id: "opt-a", label: "53 €" },
          { id: "opt-b", label: "65 €" },
          { id: "opt-c", label: "80 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "A margem é 50 × 0,30 = 15 €, e 50 € + 15 € = 65 €.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "Uma banca custa 120 € por mês e cada produto dá 3 € de margem. Quantos é preciso vender para pagar a banca?",
        options: [
          { id: "opt-a", label: "30" },
          { id: "opt-b", label: "36" },
          { id: "opt-c", label: "40" },
        ],
        correctOptionId: "opt-c",
        explanation: "120 a dividir por 3 dá 40. Só a partir daí começa a haver lucro.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "A margem de um produto é toda lucro para a loja.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A margem ainda tem de pagar a renda, os salários e as outras despesas.",
      },
    ],
  },
  moduloHtml,
);
