import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 4.º ano — "O pacote grande compensa?". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "o-pacote-grande-compensa",
    title: "O pacote grande compensa?",
    description: "Preço por quilo e por unidade.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-preco-por-unidade",
        type: "match-pairs",
        title: "Quanto custa cada um?",
        instructions: "Liga cada pacote ao preço de cada unidade (ou de cada quilo).",
        config: {
          pairs: [
            { id: "par-iogurtes-6", term: "6 iogurtes por 3 €", definition: "50 cêntimos cada" },
            { id: "par-iogurtes-4", term: "4 iogurtes por 2,40 €", definition: "60 cêntimos cada" },
            { id: "par-lapis", term: "10 lápis por 2 €", definition: "20 cêntimos cada" },
            { id: "par-arroz-2kg", term: "2 kg de arroz por 3 €", definition: "1,50 € por quilo" },
            { id: "par-arroz-1kg", term: "1 kg de arroz por 1,80 €", definition: "1,80 € por quilo" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Um pacote de 5 sumos custa 2,50 €. Quanto custa cada sumo?",
        options: [
          { id: "opt-a", label: "25 cêntimos" },
          { id: "opt-b", label: "50 cêntimos" },
          { id: "opt-c", label: "2,50 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 2,50 € a dividir por 5 dá 50 cêntimos por sumo.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "Pacote A: 4 bolachas por 2 €. Pacote B: 8 bolachas por 3,20 €. Qual é mais barato por bolacha?",
        options: [
          { id: "opt-a", label: "O pacote A (50 cêntimos cada)" },
          { id: "opt-b", label: "O pacote B (40 cêntimos cada)" },
          { id: "opt-c", label: "Custam o mesmo" },
        ],
        correctOptionId: "opt-b",
        explanation: "Muito bem! No pacote B, 3,20 € a dividir por 8 dá 40 cêntimos, menos do que 50.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "O pacote grande compensa sempre, mesmo que metade vá para o lixo.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Se se estraga e vai para o lixo, pagaste por coisas que não usaste.",
      },
    ],
  },
  moduloHtml,
);
