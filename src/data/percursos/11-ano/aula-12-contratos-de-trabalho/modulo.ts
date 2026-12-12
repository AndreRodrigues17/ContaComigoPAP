import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 12 do 11.º ano — "Contratos de trabalho". Texto em `modulo.html`. */
export const aula12: Module = buildModule(
  {
    id: "contratos-de-trabalho",
    title: "Contratos de trabalho",
    description: "Sem termo, a termo e recibos verdes.",
    order: 12,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-contrato-e",
        type: "classify",
        title: "Que tipo de vínculo é este?",
        instructions: "Lê cada caso e diz se é sem termo, a termo ou um recibo verde verdadeiro.",
        config: {
          categories: [
            { id: "sem-termo", label: "Sem termo" },
            { id: "a-termo", label: "A termo" },
            { id: "recibos", label: "Recibos verdes" },
          ],
          items: [
            { id: "item-natal", label: "Contrato de novembro a janeiro, para o Natal na loja", correctCategoryId: "a-termo" },
            { id: "item-quadros", label: "Contrato sem data de fim, depois de 90 dias à experiência", correctCategoryId: "sem-termo" },
            { id: "item-fotografo", label: "Fotógrafo que faz casamentos para vários clientes", correctCategoryId: "recibos" },
            { id: "item-licenca", label: "Trabalhar até a colega voltar da licença", correctCategoryId: "a-termo" },
            { id: "item-tradutora", label: "Tradutora que escolhe os trabalhos e os horários", correctCategoryId: "recibos" },
          ],
        },
      },
      {
        id: "atividade-falso-recibo-verde",
        type: "classify",
        title: "Verdadeiro ou falso recibo verde?",
        instructions: "Todas estas pessoas passam recibos verdes. Diz se cada sinal aponta para autonomia ou para um contrato escondido.",
        config: {
          categories: [
            { id: "autonomia", label: "Autonomia" },
            { id: "escondido", label: "Contrato escondido" },
          ],
          items: [
            { id: "item-horario", label: "Tem de picar o ponto às 9h", correctCategoryId: "escondido" },
            { id: "item-preco", label: "Decide o preço de cada trabalho", correctCategoryId: "autonomia" },
            { id: "item-ferias", label: "Precisa de pedir ao chefe para tirar férias", correctCategoryId: "escondido" },
            { id: "item-material", label: "Usa o computador e a secretária da empresa, todos os dias", correctCategoryId: "escondido" },
            { id: "item-clientes", label: "Pode recusar trabalhos e ter outros clientes", correctCategoryId: "autonomia" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-12-1",
        type: "multiple-choice",
        prompt: "O que tem de estar escrito num contrato a termo?",
        options: [
          { id: "opt-a", label: "O motivo temporário que o justifica" },
          { id: "opt-b", label: "Que não há férias" },
          { id: "opt-c", label: "Que o trabalhador paga os subsídios" },
        ],
        correctOptionId: "opt-a",
        explanation: "Sem um motivo válido, o contrato pode passar a valer como sem termo.",
      },
      {
        id: "pergunta-12-2",
        type: "multiple-choice",
        prompt: "Oferecem-te 1100 € por mês a recibos verdes ou 1000 € com contrato. O que deves ter em conta?",
        options: [
          { id: "opt-a", label: "Só o valor por mês" },
          { id: "opt-b", label: "Que com contrato há 14 pagamentos, férias e descontos feitos pela empresa" },
          { id: "opt-c", label: "Que os recibos verdes não pagam impostos" },
        ],
        correctOptionId: "opt-b",
        explanation: "1000 × 14 = 14 000 € brutos por ano, contra 1100 × 12 = 13 200 €. E ainda tens férias pagas.",
      },
      {
        id: "pergunta-12-3",
        type: "true-false",
        prompt: "Quem tem contrato a termo não tem direito a férias.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Tem férias e subsídios, na proporção do tempo trabalhado.",
      },
    ],
  },
  moduloHtml,
);
