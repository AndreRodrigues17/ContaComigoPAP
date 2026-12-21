import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 12.º ano — "Entregar o IRS". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "entregar-o-irs",
    title: "Entregar o IRS",
    description: "IRS Automático, reembolso ou pagamento.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-conta-completa",
        type: "match-pairs",
        title: "A conta completa do Nuno",
        instructions:
          "O Nuno ganhou 18 500 €. A dedução específica é de 4500 € (valor arredondado), a coleta é de 1950 €, as deduções somam 350 € e já adiantou 1720 €. Liga cada passo ao valor.",
        config: {
          pairs: [
            { id: "par-coletavel", term: "Rendimento coletável", definition: "14 000 €" },
            { id: "par-imposto", term: "Imposto depois das deduções à coleta", definition: "1600 €" },
            { id: "par-acerto", term: "Acerto final", definition: "Recebe 120 €" },
            { id: "par-esquecida", term: "Novo acerto, se juntar mais 144 € de deduções", definition: "Recebe 264 €" },
          ],
        },
      },
      {
        id: "atividade-boa-ideia-irs",
        type: "classify",
        title: "Boa ideia ou má ideia?",
        instructions: "Diz o que achas de cada decisão na altura do IRS.",
        config: {
          categories: [
            { id: "boa", label: "Boa ideia" },
            { id: "ma", label: "Má ideia" },
          ],
          items: [
            { id: "item-iban", label: "Confirmar o IBAN no Portal das Finanças", correctCategoryId: "boa" },
            { id: "item-ultimo", label: "Pedir a senha de acesso a 29 de junho", correctCategoryId: "ma" },
            { id: "item-simular", label: "Simular a declaração junta e a separada, sendo casado", correctCategoryId: "boa" },
            { id: "item-link", label: "Abrir o reembolso pelo link de uma mensagem", correctCategoryId: "ma" },
            { id: "item-omitir", label: "Não declarar a renda do quarto que alugou", correctCategoryId: "ma" },
            { id: "item-substituir", label: "Entregar uma declaração de substituição ao descobrir um erro", correctCategoryId: "boa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Até quando se entrega a declaração de IRS?",
        options: [
          { id: "opt-a", label: "31 de dezembro" },
          { id: "opt-b", label: "30 de junho" },
          { id: "opt-c", label: "31 de agosto" },
        ],
        correctOptionId: "opt-b",
        explanation: "O prazo começa a 1 de abril. 31 de agosto é o limite para pagar, se for o caso.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Tens IRS Automático. Qual é o melhor passo?",
        options: [
          { id: "opt-a", label: "Ler, comparar com as tuas despesas e só depois confirmar" },
          { id: "opt-b", label: "Confirmar logo, está sempre certo" },
          { id: "opt-c", label: "Ignorar, porque não é obrigatório declarar" },
        ],
        correctOptionId: "opt-a",
        explanation: "Está preenchida com o que as Finanças sabem. Pode faltar o que elas não sabem.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Se te enganares na declaração, já não a podes corrigir.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Podes entregar uma declaração de substituição.",
      },
    ],
  },
  moduloHtml,
);
