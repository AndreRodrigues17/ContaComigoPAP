import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 do 4.º ano — "O multibanco". Texto em `modulo.html`. */
export const aula4: Module = buildModule(
  {
    id: "o-multibanco",
    title: "O multibanco",
    description: "Levantar dinheiro: só sai o que lá está.",
    order: 4,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-palavras-multibanco",
        type: "match-pairs",
        title: "As palavras do multibanco",
        instructions: "Liga cada palavra ao que ela quer dizer.",
        config: {
          pairs: [
            { id: "par-conta", term: "Conta bancária", definition: "Onde o banco guarda o dinheiro de alguém" },
            { id: "par-saldo", term: "Saldo", definition: "O dinheiro que está na conta" },
            { id: "par-levantar", term: "Levantar", definition: "Tirar notas da conta no multibanco" },
            { id: "par-codigo", term: "Código secreto", definition: "Número que só o dono do cartão sabe" },
            { id: "par-talao", term: "Talão", definition: "Papel com a quantia e o saldo que sobra" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Uma conta tem 50 € e levantam-se 20 €. Qual é o saldo que fica?",
        options: [
          { id: "opt-a", label: "20 €" },
          { id: "opt-b", label: "30 €" },
          { id: "opt-c", label: "70 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! 50 € menos 20 € dá 30 € de saldo.",
      },
      {
        id: "pergunta-4-2",
        type: "true-false",
        prompt: "O multibanco dá sempre dinheiro, mesmo que a conta esteja vazia.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! O multibanco só entrega o dinheiro que existe na conta.",
      },
      {
        id: "pergunta-4-3",
        type: "multiple-choice",
        prompt: "De onde vem o dinheiro que os pais levantam no multibanco?",
        options: [
          { id: "opt-a", label: "Da máquina, que fabrica notas" },
          { id: "opt-b", label: "Do dinheiro que ganharam e guardaram no banco" },
          { id: "opt-c", label: "De um sorteio" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! É o dinheiro que a família ganhou, guardado na conta do banco.",
      },
    ],
  },
  moduloHtml,
);
