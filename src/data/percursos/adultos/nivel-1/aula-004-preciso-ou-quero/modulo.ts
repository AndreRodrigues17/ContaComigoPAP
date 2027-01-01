import { criarAula } from "../../criarAula";
import moduloHtml from "./modulo.html?raw";

/** Aula 4 de Adultos — "Preciso ou quero?". Texto em `modulo.html`. */
export const aula4 = criarAula(
  "preciso-ou-quero",
  {
    activities: [
      {
        id: "atividade-necessidade-ou-desejo",
        type: "classify",
        title: "Necessidade ou desejo?",
        instructions:
          "Pensa numa pessoa que vive numa cidade, trabalha a 10 quilómetros e vai de autocarro. Para cada despesa, pergunta o que acontecia se deixasse de a pagar.",
        config: {
          categories: [
            { id: "necessidade", label: "Necessidade" },
            { id: "desejo", label: "Desejo" },
          ],
          items: [
            { id: "item-renda", label: "A renda da casa", correctCategoryId: "necessidade" },
            { id: "item-medicamentos", label: "Os medicamentos receitados pelo médico", correctCategoryId: "necessidade" },
            { id: "item-series", label: "A plataforma de séries", correctCategoryId: "desejo" },
            { id: "item-passe", label: "O passe para ir trabalhar", correctCategoryId: "necessidade" },
            { id: "item-jantar", label: "Jantar fora ao sábado", correctCategoryId: "desejo" },
            { id: "item-agua", label: "A conta da água", correctCategoryId: "necessidade" },
            { id: "item-telemovel-novo", label: "Trocar de telemóvel quando o atual funciona", correctCategoryId: "desejo" },
            { id: "item-prestacao", label: "A prestação de um crédito já pedido", correctCategoryId: "necessidade" },
          ],
        },
      },
      {
        id: "atividade-o-que-pagar-primeiro",
        type: "priority-order",
        title: "O que pagar primeiro?",
        instructions:
          "Este mês, o dinheiro da Sara não chega para tudo. Ordena as despesas, da que ela deve proteger primeiro para a que pode esperar.",
        config: {
          items: [
            { id: "prio-series", label: "Plataforma de séries (11 €)" },
            { id: "prio-renda", label: "Renda da casa (450 €)" },
            { id: "prio-ginasio", label: "Ginásio (30 €)" },
            { id: "prio-supermercado", label: "Compras básicas do supermercado (220 €)" },
            { id: "prio-luz", label: "Luz, água e gás (95 €)" },
            { id: "prio-passe", label: "Passe para o trabalho (40 €)" },
            { id: "prio-jantar", label: "Jantar de aniversário de uma amiga (35 €)" },
          ],
          referenceOrder: [
            "prio-renda",
            "prio-supermercado",
            "prio-luz",
            "prio-passe",
            "prio-jantar",
            "prio-ginasio",
            "prio-series",
          ],
          explanation:
            "Primeiro a casa, a comida, a luz e a água, e o passe que a leva ao trabalho. Os desejos ficam para o fim e podem esperar por um mês melhor.",
        },
      },
      {
        id: "atividade-a-parte-de-que-precisas",
        type: "match-pairs",
        title: "A parte de que precisas",
        instructions: "Liga cada despesa à forma como se divide entre o que é preciso e o que é extra.",
        config: {
          pairs: [
            {
              id: "par-supermercado",
              term: "Supermercado de 300 €, com 60 € de doces e refrigerantes",
              definition: "240 € preciso e 60 € extra",
            },
            {
              id: "par-tarifario",
              term: "Tarifário de 35 €, quando um de 12 € chegava",
              definition: "12 € preciso e 23 € extra",
            },
            {
              id: "par-ginasio",
              term: "Mensalidade do ginásio de 30 €",
              definition: "0 € preciso e 30 € extra",
            },
            {
              id: "par-renda",
              term: "Renda de 500 €",
              definition: "500 € preciso e 0 € extra",
            },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-4-1",
        type: "multiple-choice",
        prompt: "Qual destas despesas é uma necessidade para quase toda a gente?",
        options: [
          { id: "opt-a", label: "A luz de casa" },
          { id: "opt-b", label: "Uma viagem nas férias" },
          { id: "opt-c", label: "Uma plataforma de música" },
          { id: "opt-d", label: "Um relógio novo" },
        ],
        correctOptionId: "opt-a",
        explanation: "Sem luz não se cozinha nem se aquece a casa. As outras tornam a vida mais agradável, mas consegues passar sem elas.",
      },
      {
        id: "pergunta-4-2",
        type: "multiple-choice",
        prompt: "O Fábio ganha 8 € líquidos por hora. Quantas horas de trabalho lhe custa um telemóvel de 400 €?",
        options: [
          { id: "opt-a", label: "8 horas" },
          { id: "opt-b", label: "32 horas" },
          { id: "opt-c", label: "50 horas" },
          { id: "opt-d", label: "400 horas" },
        ],
        correctOptionId: "opt-c",
        explanation: "Divide-se o preço pelo que ganha por hora: 400 € ÷ 8 € = 50 horas de trabalho.",
      },
      {
        id: "pergunta-4-3",
        type: "true-false",
        prompt: "O orçamento mais seguro é o que não tem desejo nenhum.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation:
          "A frase é falsa. Quase ninguém aguenta muito tempo sem nada de que goste, e acaba por desistir. Um desejo escolhido e que cabe no orçamento está no sítio certo.",
      },
      {
        id: "pergunta-4-4",
        type: "multiple-choice",
        prompt: "A Lúcia vive numa aldeia sem transportes públicos e trabalha a 30 quilómetros. Para ela, o carro é:",
        options: [
          { id: "opt-a", label: "Um desejo, como para toda a gente" },
          { id: "opt-b", label: "Uma necessidade, porque precisa dele para trabalhar" },
          { id: "opt-c", label: "Uma despesa ocasional" },
          { id: "opt-d", label: "Algo que deve vender já" },
        ],
        correctOptionId: "opt-b",
        explanation: "Sem carro, a Lúcia não chega ao trabalho. Para quem vive ao lado do metro, o mesmo carro pode ser sobretudo um desejo.",
      },
      {
        id: "pergunta-4-5",
        type: "multiple-choice",
        prompt: "O Gil percebe que este mês não vai conseguir pagar a conta da luz a tempo. O que deve fazer primeiro?",
        options: [
          { id: "opt-a", label: "Esperar e ver o que acontece" },
          { id: "opt-b", label: "Falar logo com a empresa da luz para combinar um prazo" },
          { id: "opt-c", label: "Pagar primeiro as séries e o ginásio" },
          { id: "opt-d", label: "Pedir um crédito rápido sem ler as condições" },
        ],
        correctOptionId: "opt-b",
        explanation: "Combinar um prazo antes de falhar é mais fácil do que depois. Esperar pode trazer juros, multas ou o corte do serviço.",
      },
    ],
  },
  moduloHtml,
);
