import { criarAula } from "../../criarAula";
import moduloHtml from "./modulo.html?raw";

/** Aula 2 de Adultos — "O dinheiro que entra". Texto em `modulo.html`. */
export const aula2 = criarAula(
  "o-dinheiro-que-entra",
  {
    activities: [
      {
        id: "atividade-certo-variavel-de-vez-em-quando",
        type: "classify",
        title: "Certo, variável ou de vez em quando?",
        instructions: "Pensa se o dinheiro vem todos os meses e se vem sempre no mesmo valor. Atenção: nem tudo é rendimento.",
        config: {
          categories: [
            { id: "certo", label: "Certo" },
            { id: "variavel", label: "Variável" },
            { id: "de-vez-em-quando", label: "De vez em quando" },
            { id: "nao-e-rendimento", label: "Não é rendimento" },
          ],
          items: [
            { id: "item-pensao-reforma", label: "A pensão de reforma", correctCategoryId: "certo" },
            { id: "item-gorjetas", label: "As gorjetas de um restaurante", correctCategoryId: "variavel" },
            { id: "item-emprestimo-irma", label: "300 € que a tua irmã te emprestou", correctCategoryId: "nao-e-rendimento" },
            { id: "item-subsidio-natal", label: "O subsídio de Natal, pago em dezembro", correctCategoryId: "de-vez-em-quando" },
            { id: "item-costureira", label: "O que uma costureira cobra às clientes", correctCategoryId: "variavel" },
            { id: "item-salario-fixo", label: "O salário fixo de um contrato", correctCategoryId: "certo" },
            { id: "item-devolucao-sapatos", label: "A devolução do dinheiro de uns sapatos", correctCategoryId: "nao-e-rendimento" },
            { id: "item-venda-bicicleta", label: "A venda da bicicleta antiga", correctCategoryId: "de-vez-em-quando" },
          ],
        },
      },
      {
        id: "atividade-a-reserva-da-vera",
        type: "balance",
        title: "A reserva da Vera",
        instructions:
          "A Vera dá explicações e paga a si própria 850 € por mês. Tem 100 € na reserva. Diz se em cada mês entra ou sai dinheiro da reserva e calcula quanto lá fica no fim.",
        config: {
          startingBalanceCents: 10000,
          labels: {
            in: "Entra na reserva",
            out: "Sai da reserva",
            question: "Quanto fica na reserva no fim?",
            right: "Certo! Na reserva ficam",
            retry: "Ainda não está certo. Compara cada mês com os 850 € e não te esqueças dos 100 € que já lá estavam.",
          },
          movements: [
            { id: "mov-julho", label: "Julho: recebeu 1020 €", amountCents: 17000, correctType: "receita" },
            { id: "mov-agosto", label: "Agosto: recebeu 640 €", amountCents: 21000, correctType: "despesa" },
            { id: "mov-setembro", label: "Setembro: recebeu 990 €", amountCents: 14000, correctType: "receita" },
            { id: "mov-outubro", label: "Outubro: recebeu 800 €", amountCents: 5000, correctType: "despesa" },
            { id: "mov-novembro", label: "Novembro: recebeu 1150 €", amountCents: 30000, correctType: "receita" },
          ],
        },
      },
      {
        id: "atividade-com-quanto-podes-contar",
        type: "match-pairs",
        title: "Com quanto podes contar?",
        instructions: "Liga cada situação ao que deves fazer.",
        config: {
          pairs: [
            {
              id: "par-subsidios",
              term: "Recebes 1010 € líquidos e dois subsídios por ano",
              definition: "Contar com 1010 € por mês",
            },
            {
              id: "par-media",
              term: "Recebeste 760 €, 900 € e 1100 € nos últimos três meses",
              definition: "Contar com um valor abaixo dos 920 € da média",
            },
            {
              id: "par-premio",
              term: "Recebeste um prémio de 200 €",
              definition: "Guardar para uma despesa que não é mensal",
            },
            {
              id: "par-recibo-verde",
              term: "Um cliente pagou-te 500 € por um recibo verde",
              definition: "Separar logo a parte que vai para o Estado",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-2-1",
        type: "multiple-choice",
        prompt: "O contrato do Luís diz 1250 €, e à conta chegam 1005 €. Que valor deve usar nas contas do mês?",
        options: [
          { id: "opt-a", label: "1250 €" },
          { id: "opt-b", label: "1005 €" },
          { id: "opt-c", label: "2255 €" },
          { id: "opt-d", label: "245 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "Usa-se o líquido, o que chega mesmo à conta. Os 1250 € são o valor do contrato, e a diferença de 245 € ficou nos descontos.",
      },
      {
        id: "pergunta-2-2",
        type: "multiple-choice",
        prompt: "A Paula recebeu 620 €, 980 €, 1100 € e 900 € nos últimos quatro meses. Qual é a média?",
        options: [
          { id: "opt-a", label: "3600 €" },
          { id: "opt-b", label: "1100 €" },
          { id: "opt-c", label: "620 €" },
          { id: "opt-d", label: "900 €" },
        ],
        correctOptionId: "opt-d",
        explanation: "Soma-se tudo: 620 € + 980 € + 1100 € + 900 € = 3600 €. Divide-se por 4 meses e dá 900 € por mês.",
      },
      {
        id: "pergunta-2-3",
        type: "true-false",
        prompt: "O subsídio de férias não deve entrar no valor com que contas num mês normal.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. O subsídio só chega uma vez por ano, por isso fica para o que não é mensal e para poupar.",
      },
      {
        id: "pergunta-2-4",
        type: "multiple-choice",
        prompt: "A Olga recebe 950 € líquidos por mês e mais dois subsídios de 950 €. Quanto recebe num ano?",
        options: [
          { id: "opt-a", label: "11 400 €" },
          { id: "opt-b", label: "12 350 €" },
          { id: "opt-c", label: "13 300 €" },
          { id: "opt-d", label: "1900 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "São 12 salários mais 2 subsídios, ou seja, 14 pagamentos. Fazendo 14 × 950 €, dá 13 300 €.",
      },
      {
        id: "pergunta-2-5",
        type: "multiple-choice",
        prompt: "O Vasco paga a si próprio 800 € por mês. Em maio recebeu 1050 €. O que deve fazer aos 250 € a mais?",
        options: [
          { id: "opt-a", label: "Pô-los na reserva para os meses fracos" },
          { id: "opt-b", label: "Gastá-los, porque foi um mês bom" },
          { id: "opt-c", label: "Passar a gastar 1050 € por mês" },
          { id: "opt-d", label: "Usá-los para começar a pagar um crédito novo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Os 1050 € − 800 € = 250 € a mais vão para a reserva. Servem para os meses em que ele receber menos de 800 €.",
      },
    ],
  },
  moduloHtml,
);
