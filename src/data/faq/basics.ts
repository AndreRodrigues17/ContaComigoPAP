/**
 * FAQ — Conceitos básicos (Fase 11): dinheiro, moedas, poupança,
 * necessidades vs. desejos.
 */
import type { FaqEntry } from "../../types";

export const basicsFaq: FaqEntry[] = [
  {
    id: "basics-01",
    category: "basics",
    question: "O que é o dinheiro?",
    variations: [
      "o que e dinheiro",
      "para que serve o dinheiro",
      "qual e a funcao do dinheiro",
      "o que significa dinheiro",
      "dinheiro o que e",
    ],
    keywords: ["dinheiro", "troca", "pagamento", "valor", "comprar"],
    answer:
      "É o que usamos para trocar por coisas de que precisamos ou de que gostamos: comida, roupa, livros ou um bilhete de cinema. Também o podemos guardar para usar mais tarde.",
    link: { label: "Aula: O que é o dinheiro? (3.º ano)", to: "/percursos/3-ano/o-que-e-o-dinheiro" },
    relatedIds: ["basics-09", "basics-05"],
    popular: true,
  },
  {
    id: "basics-02",
    category: "basics",
    question: "Quais são as moedas do euro?",
    variations: [
      "que moedas existem no euro",
      "moedas de euro lista",
      "quantas moedas tem o euro",
      "valores das moedas de euro",
    ],
    keywords: ["moedas", "euro", "centimos", "cent", "valores"],
    answer:
      "Há moedas de 1, 2, 5, 10, 20 e 50 cêntimos, e de 1 e 2 euros. Cem cêntimos são 1 euro. Na aula sobre moedas e notas podes treinar a juntar quantias.",
    link: { label: "Aula: As moedas e notas do euro (3.º ano)", to: "/percursos/3-ano/moedas-e-notas-do-euro" },
    relatedIds: ["basics-03", "basics-04"],
  },
  {
    id: "basics-03",
    category: "basics",
    question: "Quais são as notas do euro?",
    variations: [
      "que notas existem no euro",
      "qual e a maior nota de euro",
      "notas de euro valores",
      "quantas notas tem o euro",
    ],
    keywords: ["notas", "euro", "papel", "valores", "5", "10", "20", "50"],
    answer:
      "As notas mais usadas são as de 5, 10, 20 e 50 euros. Também há notas de 100 e de 200 euros, mas veem-se menos. Cada uma tem uma cor e um tamanho diferentes.",
    link: { label: "Aula: As moedas e notas do euro (3.º ano)", to: "/percursos/3-ano/moedas-e-notas-do-euro" },
    relatedIds: ["basics-02"],
  },
  {
    id: "basics-04",
    category: "basics",
    question: "O que é o troco?",
    variations: [
      "o que significa troco",
      "como funciona o troco",
      "quando me dao troco",
      "troco e o que",
    ],
    keywords: ["troco", "pagar", "conta", "diferenca", "loja"],
    answer:
      "O troco é o dinheiro que recebes de volta quando pagas com mais do que a conta custa. Por exemplo: se pagares 5 € por algo de 3,50 €, recebes 1,50 € de troco. Saber contar o troco ajuda a perceber se está certo.",
    link: { label: "Aula: Pagar e receber o troco (3.º ano)", to: "/percursos/3-ano/pagar-e-receber-o-troco" },
    relatedIds: ["basics-02"],
  },
  {
    id: "basics-05",
    category: "basics",
    question: "O que é poupar?",
    variations: [
      "o que significa poupar",
      "o que e a poupanca",
      "para que serve poupar",
      "poupar e o que",
      "como funciona poupar",
    ],
    keywords: ["poupar", "poupanca", "guardar", "dinheiro", "futuro"],
    answer:
      "Poupar é guardar uma parte do dinheiro que recebes, em vez de o gastares todo. Podes poupar para uma coisa pequena, como um livro, ou para uma maior, como as férias.",
    link: { label: "Aula: O mealheiro (3.º ano)", to: "/percursos/3-ano/o-mealheiro" },
    relatedIds: ["basics-06", "basics-13"],
    popular: true,
  },
  {
    id: "basics-06",
    category: "basics",
    question: "Porque é importante poupar?",
    variations: [
      "porque devo poupar",
      "para que e que poupa",
      "qual a importancia da poupanca",
      "vantagens de poupar",
    ],
    keywords: ["poupar", "importancia", "emergencia", "objetivo", "futuro"],
    answer:
      "Se poupares, consegues pagar um imprevisto, como uma reparação, e comprar coisas que custam mais do que o que recebes num mês. Mesmo valores pequenos vão somando.",
    link: { label: "Aula: O mealheiro (3.º ano)", to: "/percursos/3-ano/o-mealheiro" },
    relatedIds: ["budget-11", "interest-03"],
  },
  {
    id: "basics-07",
    category: "basics",
    question: "O que é um mealheiro?",
    variations: [
      "para que serve um mealheiro",
      "o que e mealheiro",
      "mealheiro como funciona",
      "cofre o que e",
    ],
    keywords: ["mealheiro", "guardar", "moedas", "cofre", "poupar"],
    answer:
      "É um sítio onde vais juntando dinheiro aos poucos. Na aula O mealheiro podes experimentar guardar dinheiro semana a semana até chegares a um objetivo.",
    link: { label: "Aula: O mealheiro (3.º ano)", to: "/percursos/3-ano/o-mealheiro" },
    relatedIds: ["basics-05", "basics-12"],
  },
  {
    id: "basics-08",
    category: "basics",
    question: "O que é a mesada?",
    variations: [
      "o que e mesada",
      "quanto e a mesada",
      "para que serve a mesada",
      "dinheiro de mesada como organizar",
      "o que e a semanada",
    ],
    keywords: ["mesada", "semanada", "receber", "organizar", "guardar", "gastar"],
    answer:
      "A mesada ou semanada é o dinheiro que recebes em casa de forma regular e que és tu a gerir. Podes dividi-la em partes: guardar, gastar e, se quiseres, partilhar.",
    link: { label: "Aula: O meu dinheiro (5.º ano)", to: "/percursos/5-ano/o-meu-dinheiro" },
    relatedIds: ["budget-08", "basics-05"],
  },
  {
    id: "basics-09",
    category: "basics",
    question: "Qual é a diferença entre necessidades e desejos?",
    variations: [
      "o que sao necessidades e desejos",
      "diferenca entre preciso e quero",
      "necessidade e o que",
      "desejo e o que",
      "o que preciso e o que quero",
    ],
    keywords: ["necessidade", "desejo", "preciso", "quero", "prioridade"],
    answer:
      "Necessidades são as coisas de que precisamos mesmo, como comida, roupa e material da escola. Desejos são os extras de que gostamos, como um gelado ou um brinquedo.",
    link: { label: "Aula: Preciso ou quero? (3.º ano)", to: "/percursos/3-ano/preciso-ou-quero" },
    relatedIds: ["basics-10", "basics-11"],
    popular: true,
  },
  {
    id: "basics-10",
    category: "basics",
    question: "Quais são exemplos de necessidades?",
    variations: [
      "o que e uma necessidade exemplos",
      "da me exemplos de necessidades",
      "quais sao as necessidades basicas",
      "exemplos de coisas de que preciso",
    ],
    keywords: ["necessidade", "exemplos", "comida", "saude", "casa"],
    answer:
      "A comida, a água, a roupa, o material escolar e as despesas da casa são necessidades. Precisamos delas para viver e estudar.",
    link: { label: "Aula: Preciso ou quero? (3.º ano)", to: "/percursos/3-ano/preciso-ou-quero" },
    relatedIds: ["basics-09", "basics-11"],
  },
  {
    id: "basics-11",
    category: "basics",
    question: "Quais são exemplos de desejos?",
    variations: [
      "o que e um desejo exemplos",
      "da me exemplos de desejos",
      "o que sao coisas que quero",
      "exemplos de gastos por gosto",
    ],
    keywords: ["desejo", "exemplos", "brinquedo", "gelado", "jogo"],
    answer:
      "Um gelado na praia, um videojogo novo ou um brinquedo são desejos: gostamos deles, mas conseguimos viver sem eles. Podes comprá-los, desde que sobre dinheiro para o que é preciso e para poupar.",
    link: { label: "Aula: Preciso ou quero? (3.º ano)", to: "/percursos/3-ano/preciso-ou-quero" },
    relatedIds: ["basics-09", "basics-16"],
  },
  {
    id: "basics-12",
    category: "basics",
    question: "Como posso começar a poupar desde pequeno?",
    variations: [
      "como poupar sendo crianca",
      "comecar a poupar cedo como",
      "dicas para poupar no primeiro dinheiro",
      "como comecar a guardar dinheiro",
    ],
    keywords: ["poupar", "comecar", "pequeno", "habito", "semana"],
    answer:
      "Guarda uma parte pequena e fixa do que recebes, por exemplo 1 € de cada 5 €. Usa um mealheiro ou um frasco e escolhe um objetivo.",
    link: { label: "Aula: O mealheiro (3.º ano)", to: "/percursos/3-ano/o-mealheiro" },
    relatedIds: ["basics-07", "basics-13"],
  },
  {
    id: "basics-13",
    category: "basics",
    question: "Como defino um objetivo de poupança?",
    variations: [
      "o que e um objetivo de poupanca",
      "como criar um objetivo para poupar",
      "definir meta de poupanca",
      "como decidir para que poupar",
    ],
    keywords: ["objetivo", "meta", "poupanca", "prazo", "valor"],
    answer:
      "Precisas de um valor e de um prazo. Por exemplo: 30 € para um livro daqui a 3 meses dá 10 € por mês.",
    link: { label: "Aula: Objetivos de poupança (5.º ano)", to: "/percursos/5-ano/objetivos-de-poupanca" },
    relatedIds: ["basics-05", "budget-12"],
  },
  {
    id: "basics-14",
    category: "basics",
    question: "Porquê comparar preços antes de comprar?",
    variations: [
      "para que serve comparar precos",
      "vantagem de comparar precos",
      "porque devo ver varios sitios antes de comprar",
      "comparacao de precos e importante",
    ],
    keywords: ["comparar", "precos", "comprar", "poupar", "oferta"],
    answer:
      "O mesmo produto pode custar valores diferentes em cada loja. Se comparares antes, podes levar a mesma coisa e gastar menos.",
    link: { label: "Aula: O mesmo produto, preços diferentes (3.º ano)", to: "/percursos/3-ano/o-mesmo-produto-precos-diferentes" },
    relatedIds: ["basics-15", "security-07"],
  },
  {
    id: "basics-15",
    category: "basics",
    question: "Porque é que os preços são diferentes de loja para loja?",
    variations: [
      "porque custam as coisas valores diferentes",
      "porque muda o preco do mesmo produto",
      "porque ha produtos mais baratos num sitio",
      "de que depende o preco das coisas",
    ],
    keywords: ["preco", "loja", "custo", "diferenca", "margem"],
    answer:
      "Cada loja tem os seus custos, como o transporte, o espaço e o pessoal, e escolhe quanto quer ganhar. Por isso o mesmo artigo pode custar mais num sítio do que noutro.",
    link: { label: "Aula: O mesmo produto, preços diferentes (3.º ano)", to: "/percursos/3-ano/o-mesmo-produto-precos-diferentes" },
    relatedIds: ["basics-14", "interest-09"],
  },
  {
    id: "basics-16",
    category: "basics",
    question: "O que é gastar com responsabilidade?",
    variations: [
      "o que significa gastar com responsabilidade",
      "como gastar bem o dinheiro",
      "gastar de forma consciente e como",
      "o que e consumo responsavel",
    ],
    keywords: ["gastar", "responsabilidade", "consciente", "decisao", "equilibrio"],
    answer:
      "É pensar antes de comprar. Preciso mesmo disto? Cabe no meu orçamento? Há mais barato noutro sítio? Não quer dizer deixar de gastar.",
    link: { label: "Aula: A regra das 48 horas (6.º ano)", to: "/percursos/6-ano/a-regra-das-48-horas" },
    relatedIds: ["basics-09", "basics-14"],
  },
];
