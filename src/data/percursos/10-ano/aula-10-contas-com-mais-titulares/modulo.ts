import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 10 do 10.º ano — "Contas com mais titulares". Texto em `modulo.html`. */
export const aula10: Module = buildModule(
  {
    id: "contas-com-mais-titulares",
    title: "Contas com mais titulares",
    description: "Conta solidária e conta conjunta.",
    order: 10,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-solidaria-ou-conjunta",
        type: "classify",
        title: "Solidária ou conjunta?",
        instructions: "Decide que tipo de conta corresponde a cada situação.",
        config: {
          categories: [
            { id: "solidaria", label: "Solidária" },
            { id: "conjunta", label: "Conjunta" },
          ],
          items: [
            { id: "item-sozinho", label: "Qualquer titular pode pagar o supermercado sozinho", correctCategoryId: "solidaria" },
            { id: "item-todos", label: "Todos têm de autorizar cada transferência", correctCategoryId: "conjunta" },
            { id: "item-clube", label: "Um clube não quer que ninguém gaste sem o outro saber", correctCategoryId: "conjunta" },
            { id: "item-esvaziar", label: "Um titular pode levantar tudo sem avisar", correctCategoryId: "solidaria" },
            { id: "item-heranca", label: "Três irmãos guardam uma herança até a dividirem", correctCategoryId: "conjunta" },
            { id: "item-casal", label: "Um casal quer pagar contas depressa e confia um no outro", correctCategoryId: "solidaria" },
          ],
        },
      },
      {
        id: "atividade-mes-da-casa",
        type: "balance",
        title: "O mês da conta da casa",
        instructions:
          "O Jaime e a Nádia usam a conta solidária só para despesas comuns. Diz se cada valor entra ou sai e calcula o saldo no fim do mês.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-jaime", label: "Transferência do Jaime", amountCents: 45000, correctType: "receita" },
            { id: "mov-nadia", label: "Transferência da Nádia", amountCents: 45000, correctType: "receita" },
            { id: "mov-renda", label: "Renda", amountCents: 62000, correctType: "despesa" },
            { id: "mov-luz", label: "Luz, água e internet", amountCents: 9500, correctType: "despesa" },
            { id: "mov-supermercado", label: "Supermercado", amountCents: 14000, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-10-1",
        type: "multiple-choice",
        prompt: "Numa conta solidária com dois titulares, quem pode levantar todo o dinheiro?",
        options: [
          { id: "opt-a", label: "Só o primeiro titular" },
          { id: "opt-b", label: "Qualquer um dos dois, sozinho" },
          { id: "opt-c", label: "Ninguém, sem ir ao balcão" },
        ],
        correctOptionId: "opt-b",
        explanation: "É o que a torna prática, e também o que a torna arriscada.",
      },
      {
        id: "pergunta-10-2",
        type: "multiple-choice",
        prompt: "A avó quer que a neta lhe pague as contas, sem lhe dar o dinheiro. O que é melhor?",
        options: [
          { id: "opt-a", label: "Dar-lhe o código do cartão" },
          { id: "opt-b", label: "Passar a conta para o nome da neta" },
          { id: "opt-c", label: "Autorizá-la no banco a movimentar a conta" },
        ],
        correctOptionId: "opt-c",
        explanation: "Assim pode pagar, mas a dona do dinheiro continua a ser a avó. Os códigos nunca se partilham.",
      },
      {
        id: "pergunta-10-3",
        type: "true-false",
        prompt: "Numa conta conjunta, cada saída de dinheiro precisa da autorização de todos.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. É isso que a distingue da solidária.",
      },
    ],
  },
  moduloHtml,
);
