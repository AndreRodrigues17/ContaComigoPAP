import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 14 do 7.º ano — "Phishing e burlas". Texto em `modulo.html`. */
export const aula14: Module = buildModule(
  {
    id: "phishing-e-burlas",
    title: "Phishing e burlas",
    description: "SMS, emails e chamadas falsas.",
    order: 14,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-que-truque",
        type: "classify",
        title: "Que truque é este?",
        instructions: "Estas mensagens são todas falsas. Descobre o truque principal de cada uma.",
        config: {
          categories: [
            { id: "pressa", label: "Pressa" },
            { id: "medo", label: "Medo" },
            { id: "premio", label: "Prémio" },
          ],
          items: [
            { id: "item-iphone", label: "\"Parabéns! Ganhaste um telemóvel novo.\"", correctCategoryId: "premio" },
            { id: "item-dez-minutos", label: "\"Só tens 10 minutos para responder.\"", correctCategoryId: "pressa" },
            { id: "item-roubo", label: "\"Alguém está a roubar a tua conta.\"", correctCategoryId: "medo" },
            { id: "item-reembolso", label: "\"Tens 180 € para receber. Carrega aqui.\"", correctCategoryId: "premio" },
            { id: "item-tribunal", label: "\"Vais ser processado em tribunal.\"", correctCategoryId: "medo" },
            { id: "item-ultima", label: "\"Último aviso: paga até às 18 h de hoje.\"", correctCategoryId: "pressa" },
          ],
        },
      },
      {
        id: "atividade-o-que-fazer",
        type: "match-pairs",
        title: "O que fazes?",
        instructions: "Liga cada situação à melhor reação.",
        config: {
          pairs: [
            { id: "par-sms-banco", term: "SMS do \"banco\" com um link", definition: "Não carregar e abrir a aplicação do banco" },
            { id: "par-familiar", term: "\"Mãe, este é o meu número novo\"", definition: "Ligar para o número antigo e confirmar" },
            { id: "par-codigo", term: "Chamada a pedir o código do SMS", definition: "Desligar, sem dizer o código" },
            { id: "par-caiu", term: "Já deste os dados do cartão", definition: "Ligar logo ao banco para bloquear o cartão" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-14-1",
        type: "multiple-choice",
        prompt: "Recebes um SMS na mesma conversa das mensagens verdadeiras do banco, com um link. O que fazes?",
        options: [
          { id: "opt-a", label: "Carrego, porque a conversa é a do banco" },
          { id: "opt-b", label: "Respondo a perguntar se é verdade" },
          { id: "opt-c", label: "Não carrego e vejo na aplicação do banco" },
        ],
        correctOptionId: "opt-c",
        explanation: "O remetente pode ser falsificado. Confirma-se sempre por outro caminho.",
      },
      {
        id: "pergunta-14-2",
        type: "multiple-choice",
        prompt: "Um comprador diz que precisa do número e do código do teu cartão para te pagar. O que é isto?",
        options: [
          { id: "opt-a", label: "Uma burla" },
          { id: "opt-b", label: "Uma venda normal" },
          { id: "opt-c", label: "Uma regra dos sites de vendas" },
        ],
        correctOptionId: "opt-a",
        explanation: "Com o número e o código do cartão gasta-se o teu dinheiro. Para receber, basta o IBAN ou o número de telemóvel.",
      },
      {
        id: "pergunta-14-3",
        type: "true-false",
        prompt: "Se uma mensagem não tem erros de português, é de confiança.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Muitas mensagens falsas estão bem escritas.",
      },
    ],
  },
  moduloHtml,
);
