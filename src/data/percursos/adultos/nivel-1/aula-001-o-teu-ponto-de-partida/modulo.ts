import { criarAula } from "../../criarAula";
import moduloHtml from "./modulo.html?raw";

/** Aula 1 de Adultos — "O teu ponto de partida". Texto em `modulo.html`. */
export const aula1 = criarAula(
  "o-teu-ponto-de-partida",
  {
    activities: [
      {
        id: "atividade-entra-sai-tens-deves",
        type: "classify",
        title: "Entra, sai, tens ou deves?",
        instructions: "Escolhe o sítio certo de cada valor. Pensa se fala do mês ou de hoje.",
        config: {
          categories: [
            { id: "entra", label: "Entra" },
            { id: "sai", label: "Sai" },
            { id: "tens", label: "Tens" },
            { id: "deves", label: "Deves" },
          ],
          items: [
            { id: "item-pensao", label: "A pensão que recebes todos os meses", correctCategoryId: "entra" },
            { id: "item-prestacao-frigorifico", label: "A prestação mensal do frigorífico", correctCategoryId: "sai" },
            { id: "item-falta-frigorifico", label: "O que falta pagar do frigorífico", correctCategoryId: "deves" },
            { id: "item-conta-poupanca", label: "O dinheiro na conta poupança", correctCategoryId: "tens" },
            { id: "item-supermercado", label: "As compras do supermercado", correctCategoryId: "sai" },
            { id: "item-emprestimo-amigo", label: "Os 150 € que um amigo te emprestou", correctCategoryId: "deves" },
            { id: "item-mota", label: "O valor a que conseguias vender a mota", correctCategoryId: "tens" },
            { id: "item-trabalho-fim-de-semana", label: "O pagamento de um trabalho de fim de semana", correctCategoryId: "entra" },
          ],
        },
      },
      {
        id: "atividade-o-mes-do-paulo",
        type: "balance",
        title: "O mês do Paulo",
        instructions: "Diz o que entra e o que sai. Depois calcula quanto sobrou ao Paulo no fim do mês.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-salario", label: "Salário que chegou à conta", amountCents: 105000, correctType: "receita" },
            { id: "mov-trabalho-a-parte", label: "Trabalho pago à parte", amountCents: 6000, correctType: "receita" },
            { id: "mov-renda", label: "Renda do quarto", amountCents: 38000, correctType: "despesa" },
            { id: "mov-supermercado", label: "Supermercado", amountCents: 24000, correctType: "despesa" },
            { id: "mov-contas-casa", label: "Água, luz, gás e internet", amountCents: 12500, correctType: "despesa" },
            { id: "mov-passe", label: "Passe", amountCents: 4000, correctType: "despesa" },
            { id: "mov-telemovel", label: "Prestação do telemóvel", amountCents: 3500, correctType: "despesa" },
            { id: "mov-saidas", label: "Saídas com amigos", amountCents: 9500, correctType: "despesa" },
          ],
        },
      },
      {
        id: "atividade-o-que-fazer-em-cada-situacao",
        type: "match-pairs",
        title: "O que fazer em cada situação",
        instructions: "Liga cada situação ao passo que faz mais sentido.",
        config: {
          pairs: [
            {
              id: "par-sobra-tens-mais",
              term: "Sobra dinheiro e tens mais do que deves",
              definition: "Pensar em objetivos para o que sobra",
            },
            {
              id: "par-sobra-deves-mais",
              term: "Sobra dinheiro, mas deves mais do que tens",
              definition: "Usar o que sobra para baixar as dívidas",
            },
            {
              id: "par-falta-tens-mais",
              term: "Falta dinheiro no fim do mês, mas tens poupanças",
              definition: "Rever os gastos antes de as poupanças acabarem",
            },
            {
              id: "par-falta-deves-mais",
              term: "Falta dinheiro no fim do mês e deves mais do que tens",
              definition: "Travar já o que sai, porque é o caso mais urgente",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-1-1",
        type: "multiple-choice",
        prompt: "A Sandra recebe 1320 € por mês e gasta 1265 €. Qual é o saldo do mês?",
        options: [
          { id: "opt-a", label: "45 €" },
          { id: "opt-b", label: "2585 €" },
          { id: "opt-c", label: "55 €" },
          { id: "opt-d", label: "1265 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "O saldo é o que entra menos o que sai: 1320 € − 1265 € = 55 €.",
      },
      {
        id: "pergunta-1-2",
        type: "multiple-choice",
        prompt:
          "O Rui tem uma casa que vale 140 000 € e 3000 € na poupança. Deve 110 000 € ao banco. Qual é o património líquido dele?",
        options: [
          { id: "opt-a", label: "33 000 €" },
          { id: "opt-b", label: "143 000 €" },
          { id: "opt-c", label: "30 000 €" },
          { id: "opt-d", label: "110 000 €" },
        ],
        correctOptionId: "opt-a",
        explanation: "Tem 140 000 € + 3000 € = 143 000 €. Menos os 110 000 € que deve, ficam 33 000 €.",
      },
      {
        id: "pergunta-1-3",
        type: "true-false",
        prompt: "O limite do cartão de crédito conta como dinheiro que tens.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. O limite é só o máximo que podes ficar a dever, e não dinheiro teu.",
      },
      {
        id: "pergunta-1-4",
        type: "multiple-choice",
        prompt: "Pagas 150 € por mês de um crédito e ainda faltam 3900 €. Onde escreves estes valores?",
        options: [
          { id: "opt-a", label: "150 € no que deves e 3900 € no que sai" },
          { id: "opt-b", label: "150 € no que sai e 3900 € no que deves" },
          { id: "opt-c", label: "Os dois valores no que deves" },
          { id: "opt-d", label: "Os dois valores no que sai" },
        ],
        correctOptionId: "opt-b",
        explanation: "A prestação é o que pagas todos os meses, por isso vai para o que sai. O que falta pagar vai para o que deves.",
      },
      {
        id: "pergunta-1-5",
        type: "multiple-choice",
        prompt: "Sobram 80 € por mês à Inês, e ela deve mais 6000 € do que tem. O que é verdade?",
        options: [
          { id: "opt-a", label: "Está bem e não precisa de mudar nada" },
          { id: "opt-b", label: "Está pior a cada mês que passa" },
          { id: "opt-c", label: "Tem 80 € de património líquido" },
          { id: "opt-d", label: "Deve mais do que tem, mas está a recuperar" },
        ],
        correctOptionId: "opt-d",
        explanation: "Sobra-lhe dinheiro, por isso está a recuperar. Mas deve mais do que tem, e o património líquido dela é negativo.",
      },
    ],
  },
  moduloHtml,
);
