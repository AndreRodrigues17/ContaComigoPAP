import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 do 10.º ano — "Excel avançado". Texto em `modulo.html`. */
export const aula2: Module = buildModule(
  {
    id: "excel-avancado",
    title: "Excel avançado",
    description: "Orçamento anual com categorias e gráficos.",
    order: 2,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-resultado-da-formula",
        type: "match-pairs",
        title: "Que resultado dá?",
        instructions:
          "Na coluna B está a categoria e na C o valor. Linha 2: Casa, 400. Linha 3: Comida, 120. Linha 4: Lazer, 30. Linha 5: Comida, 80. Linha 6: Lazer, 25. Liga cada fórmula ao resultado.",
        config: {
          pairs: [
            { id: "par-comida", term: "=SOMA.SE(B2:B6;\"Comida\";C2:C6)", definition: "200" },
            { id: "par-lazer", term: "=SOMA.SE(B2:B6;\"Lazer\";C2:C6)", definition: "55" },
            { id: "par-total", term: "=SOMA(C2:C6)", definition: "655" },
            { id: "par-saude", term: "=SOMA.SE(B2:B6;\"Saúde\";C2:C6)", definition: "0" },
          ],
        },
      },
      {
        id: "atividade-que-grafico",
        type: "classify",
        title: "Que gráfico escolhes?",
        instructions: "Escolhe o gráfico que responde melhor a cada pergunta.",
        config: {
          categories: [
            { id: "circular", label: "Circular" },
            { id: "linhas", label: "Linhas" },
            { id: "colunas", label: "Colunas" },
          ],
          items: [
            { id: "item-peso", label: "Que parte do total vai para a casa?", correctCategoryId: "circular" },
            { id: "item-luz", label: "Como mudou a conta da luz ao longo do ano?", correctCategoryId: "linhas" },
            { id: "item-previsto", label: "Em cada categoria, gastei mais ou menos do que o previsto?", correctCategoryId: "colunas" },
            { id: "item-poupanca", label: "A poupança tem crescido de mês para mês?", correctCategoryId: "linhas" },
            { id: "item-fatias", label: "Como se divide o orçamento pelas categorias?", correctCategoryId: "circular" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "O que faz a função SOMA.SE?",
        options: [
          { id: "opt-a", label: "Soma tudo na coluna" },
          { id: "opt-b", label: "Conta quantas linhas existem" },
          { id: "opt-c", label: "Soma só as linhas que cumprem uma condição" },
        ],
        correctOptionId: "opt-c",
        explanation: "Por exemplo, só as linhas em que a categoria é \"Casa\".",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "A soma da categoria \"Comida\" dá 0, mas tu registaste despesas. Qual é a causa mais provável?",
        options: [
          { id: "opt-a", label: "O Excel só soma valores acima de 100" },
          { id: "opt-b", label: "O nome da categoria está escrito de maneira diferente no registo" },
          { id: "opt-c", label: "Falta o gráfico" },
        ],
        correctOptionId: "opt-b",
        explanation: "Para a fórmula, \"Comida\" e \"Comidas\" são categorias diferentes.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "O gráfico de linhas é bom para ver como uma despesa muda ao longo dos meses.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. A linha mostra logo as subidas e as descidas.",
      },
    ],
  },
  moduloHtml,
);
