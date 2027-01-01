import { criarAula } from "../../criarAula";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 de Adultos — "O dinheiro que sai". Texto em `modulo.html`. */
export const aula3 = criarAula(
  "o-dinheiro-que-sai",
  {
    activities: [
      {
        id: "atividade-fixa-variavel-ou-ocasional",
        type: "classify",
        title: "Fixa, variável ou ocasional?",
        instructions: "Pensa se a despesa acontece todos os meses e se o valor é sempre o mesmo. Atenção: nem tudo é despesa.",
        config: {
          categories: [
            { id: "fixa", label: "Fixa" },
            { id: "variavel", label: "Variável" },
            { id: "ocasional", label: "Ocasional" },
            { id: "nao-e-despesa", label: "Não é despesa" },
          ],
          items: [
            { id: "item-renda", label: "A renda da casa", correctCategoryId: "fixa" },
            { id: "item-supermercado", label: "As compras no supermercado", correctCategoryId: "variavel" },
            { id: "item-seguro-anual", label: "O seguro do carro, pago uma vez por ano", correctCategoryId: "ocasional" },
            { id: "item-ginasio", label: "A mensalidade do ginásio", correctCategoryId: "fixa" },
            { id: "item-luz", label: "A fatura da luz", correctCategoryId: "variavel" },
            { id: "item-prendas", label: "As prendas de Natal", correctCategoryId: "ocasional" },
            { id: "item-poupanca", label: "100 € que passaste para a conta poupança", correctCategoryId: "nao-e-despesa" },
            { id: "item-combustivel", label: "O combustível do carro", correctCategoryId: "variavel" },
          ],
        },
      },
      {
        id: "atividade-a-conta-das-ocasionais",
        type: "balance",
        title: "A conta das ocasionais",
        instructions:
          "O Dário põe 90 € por mês numa conta à parte para as despesas ocasionais. Começou o ano com a conta a zero. Diz se em cada linha entra ou sai dinheiro dessa conta e calcula quanto lá fica em setembro.",
        config: {
          startingBalanceCents: 0,
          labels: {
            in: "Entra na conta",
            out: "Sai da conta",
            question: "Quanto fica na conta no fim de setembro?",
            right: "Certo! Na conta ficam",
            retry: "Ainda não está certo. O que o Dário junta entra na conta, e o que paga sai dela.",
          },
          movements: [
            { id: "mov-jan-mar", label: "Janeiro a março: junta 3 × 90 €", amountCents: 27000, correctType: "receita" },
            { id: "mov-seguro", label: "Março: paga o seguro do carro, 240 €", amountCents: 24000, correctType: "despesa" },
            { id: "mov-abr-jun", label: "Abril a junho: junta 3 × 90 €", amountCents: 27000, correctType: "receita" },
            { id: "mov-iuc", label: "Junho: paga o IUC, 95 €", amountCents: 9500, correctType: "despesa" },
            { id: "mov-jul-set", label: "Julho a setembro: junta 3 × 90 €", amountCents: 27000, correctType: "receita" },
            { id: "mov-revisao", label: "Setembro: paga a revisão do carro, 210 €", amountCents: 21000, correctType: "despesa" },
          ],
        },
      },
      {
        id: "atividade-como-contar-cada-despesa",
        type: "match-pairs",
        title: "Como contar cada despesa?",
        instructions: "Liga cada situação à forma certa de a pôr nas contas do mês.",
        config: {
          pairs: [
            {
              id: "par-luz",
              term: "A luz custa 40 € no verão e 90 € no inverno",
              definition: "Usar a média do ano",
            },
            {
              id: "par-seguro",
              term: "Pagas 420 € de seguro uma vez por ano",
              definition: "Pôr 35 € de lado por mês",
            },
            {
              id: "par-cartao",
              term: "Pagas as compras com o cartão de crédito",
              definition: "Contar as compras, e não o pagamento do cartão",
            },
            {
              id: "par-condominio",
              term: "O condomínio custa 90 € de três em três meses",
              definition: "Contar 30 € por mês",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Qual destas despesas é ocasional?",
        options: [
          { id: "opt-a", label: "A renda da casa" },
          { id: "opt-b", label: "O IUC do carro" },
          { id: "opt-c", label: "As compras no supermercado" },
          { id: "opt-d", label: "A mensalidade da internet" },
        ],
        correctOptionId: "opt-b",
        explanation: "O IUC paga-se uma vez por ano, por isso é ocasional. A renda e a internet são fixas, e o supermercado é variável.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "O Sérgio gastou 280 €, 340 € e 310 € no supermercado nos últimos três meses. Com quanto deve contar por mês?",
        options: [
          { id: "opt-a", label: "930 €" },
          { id: "opt-b", label: "280 €" },
          { id: "opt-c", label: "310 €" },
          { id: "opt-d", label: "340 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "Soma-se tudo: 280 € + 340 € + 310 € = 930 €. Divide-se por 3 meses e dá 310 € por mês.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "Uma despesa fixa é sempre uma despesa obrigatória.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. Fixa quer dizer que se repete com o mesmo valor. A mensalidade do ginásio é fixa e pode ser cancelada.",
      },
      {
        id: "pergunta-3-4",
        type: "multiple-choice",
        prompt: "A Teresa soma 960 € de despesas ocasionais num ano. Quanto deve pôr de lado por mês?",
        options: [
          { id: "opt-a", label: "80 €" },
          { id: "opt-b", label: "96 €" },
          { id: "opt-c", label: "160 €" },
          { id: "opt-d", label: "960 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Divide-se o total do ano por 12 meses: 960 € ÷ 12 = 80 € por mês.",
      },
      {
        id: "pergunta-3-5",
        type: "multiple-choice",
        prompt:
          "No mês passado, o Henrique pagou 500 € de renda e fez 400 € de compras com o cartão de crédito. Este mês, o banco tirou da conta os 400 € do cartão. Quanto gastou ele no mês passado?",
        options: [
          { id: "opt-a", label: "1300 €" },
          { id: "opt-b", label: "900 €" },
          { id: "opt-c", label: "500 €" },
          { id: "opt-d", label: "400 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Gastou 500 € + 400 € = 900 €. O pagamento do cartão é o mesmo dinheiro das compras, por isso não se conta outra vez.",
      },
    ],
  },
  moduloHtml,
);
