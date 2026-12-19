import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 10.º ano — "Saldo disponível e contabilístico". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "saldo-disponivel-e-contabilistico",
    title: "Saldo disponível e contabilístico",
    description: "Porque é que o dinheiro ainda não aparece.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-quanto-posso-gastar",
        type: "match-pairs",
        title: "Quanto posso gastar?",
        instructions: "Calcula o saldo disponível em cada caso, sem usar descoberto, e liga-o ao valor.",
        config: {
          pairs: [
            { id: "par-compra", term: "Contabilístico 250 €, com uma compra de 40 € por processar", definition: "210 €" },
            { id: "par-cheque", term: "Contabilístico 250 €, que inclui um cheque de 150 € por confirmar", definition: "100 €" },
            { id: "par-cativo", term: "Contabilístico 250 €, com 80 € cativos numa bomba de gasolina", definition: "170 €" },
            { id: "par-autorizado", term: "Saldo autorizado 250 €, com 200 € de limite de descoberto", definition: "50 €" },
          ],
        },
      },
      {
        id: "atividade-ja-ou-mais-tarde",
        type: "classify",
        title: "Já posso usar?",
        instructions: "Diz se o dinheiro fica logo disponível ou se tens de esperar.",
        config: {
          categories: [
            { id: "ja", label: "Já posso usar" },
            { id: "esperar", label: "Tenho de esperar" },
          ],
          items: [
            { id: "item-imediata", label: "Transferência imediata que acabou de chegar", correctCategoryId: "ja" },
            { id: "item-cheque", label: "Cheque depositado há uma hora", correctCategoryId: "esperar" },
            { id: "item-cativo", label: "Valor cativo por um hotel", correctCategoryId: "esperar" },
            { id: "item-salario", label: "Salário que já aparece no saldo disponível", correctCategoryId: "ja" },
            { id: "item-envelope", label: "Envelope com notas deixado numa máquina no domingo, ainda por contar", correctCategoryId: "esperar" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Contabilístico: 400 €. Disponível: 260 €. Queres comprar uma coisa de 300 €. O que acontece?",
        options: [
          { id: "opt-a", label: "O pagamento pode ser recusado ou deixar-te a descoberto" },
          { id: "opt-b", label: "Podes comprar e ainda sobram 100 €" },
          { id: "opt-c", label: "O banco oferece a diferença" },
        ],
        correctOptionId: "opt-a",
        explanation: "Só podes contar com os 260 € disponíveis.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "O que é dinheiro cativo?",
        options: [
          { id: "opt-a", label: "Dinheiro que o banco te emprestou" },
          { id: "opt-b", label: "Dinheiro que perdeste" },
          { id: "opt-c", label: "Dinheiro teu que está bloqueado por algum tempo" },
        ],
        correctOptionId: "opt-c",
        explanation: "Acontece muito em hotéis e bombas de gasolina, até cobrarem o valor certo.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "O saldo autorizado é sempre dinheiro teu.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Pode incluir o limite do descoberto, que é um empréstimo.",
      },
    ],
  },
  moduloHtml,
);
