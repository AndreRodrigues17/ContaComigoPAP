import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/**
 * Módulo 1 do 3.º Ciclo — "Bancos e contas bancárias".
 * Duas atividades: associar termos a definições (nova, "match-pairs") e
 * identificar tentativas de burla em mensagens fictícias (reutiliza
 * "classify", que serve perfeitamente para uma classificação binária).
 */
export const modulo1: Module = buildModule(
  {
    id: "bancos-e-contas-bancarias",
    title: "Bancos e contas bancárias",
    description: "Para que servem os bancos, tipos de conta e segurança básica.",
    order: 1,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-associar-termos",
        type: "match-pairs",
        title: "Associa cada termo à sua definição",
        instructions: "Escolhe um termo e depois a definição que lhe corresponde.",
        config: {
          pairs: [
            { id: "conta-ordem", term: "Conta à ordem", definition: "Conta do dia a dia, para receber e pagar." },
            { id: "conta-poupanca", term: "Conta poupança", definition: "Conta para guardar dinheiro durante mais tempo." },
            { id: "cartao-debito", term: "Cartão de débito", definition: "O dinheiro sai logo da conta quando se paga." },
            { id: "iban", term: "IBAN", definition: "Código que identifica a conta bancária." },
            { id: "pin", term: "PIN", definition: "Código secreto que nunca se partilha com ninguém." },
          ],
        },
      },
      {
        id: "atividade-identificar-burlas",
        type: "classify",
        title: "É uma burla?",
        instructions: "Lê cada mensagem e classifica-a como \"Burla\" ou \"Mensagem segura\".",
        config: {
          categories: [
            { id: "burla", label: "Burla" },
            { id: "segura", label: "Mensagem segura" },
          ],
          items: [
            {
              id: "msg-pin",
              label: "\"Envie o código do seu cartão para desbloquear a conta.\"",
              correctCategoryId: "burla",
            },
            {
              id: "msg-extrato",
              label: "\"O seu extrato mensal já está disponível na aplicação do banco.\"",
              correctCategoryId: "segura",
            },
            {
              id: "msg-premio",
              label: "\"Ganhou um prémio! Confirme o PIN para receber.\"",
              correctCategoryId: "burla",
            },
            {
              id: "msg-mbway",
              label: "\"Recebeu 5 € por MB WAY de um contacto conhecido.\"",
              correctCategoryId: "segura",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "Para que serve principalmente uma conta poupança?",
        options: [
          { id: "opt-a", label: "Para pagar despesas do dia a dia" },
          { id: "opt-b", label: "Para guardar dinheiro durante mais tempo" },
          { id: "opt-c", label: "Para pedir dinheiro emprestado" },
        ],
        correctOptionId: "opt-b",
        explanation: "Certo! A conta poupança serve para guardar dinheiro durante mais tempo.",
      },
      {
        id: "pergunta-1-2",
        type: "true-false",
        prompt: "É seguro partilhar o PIN do cartão se for pedido por SMS \"em nome do banco\".",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Exato! Os bancos nunca pedem o PIN por SMS, telefone ou email. É sempre uma burla.",
      },
      {
        id: "pergunta-1-3",
        type: "multiple-choice",
        prompt: "O que acontece quando pagas com um cartão de débito?",
        options: [
          { id: "opt-a", label: "O dinheiro sai logo da tua conta" },
          { id: "opt-b", label: "O dinheiro fica guardado para pagar depois" },
          { id: "opt-c", label: "Não é preciso ter dinheiro na conta" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Com o cartão de débito, o dinheiro sai logo da conta à ordem.",
      },
    ],
  },
  moduloHtml,
);
