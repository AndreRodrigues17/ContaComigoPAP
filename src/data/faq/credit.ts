/**
 * FAQ — Crédito, empréstimos e dívida (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const creditFaq: FaqEntry[] = [
  {
    id: "credit-01",
    category: "credit",
    question: "O que é o crédito?",
    variations: [
      "o que e credito",
      "credito e o que",
      "como funciona pedir dinheiro emprestado",
      "o que significa ter credito",
    ],
    keywords: ["credito", "emprestimo", "dinheiro", "devolver", "juros"],
    answer:
      "Crédito é receber dinheiro agora e devolver depois, com juros: é um empréstimo. Pode ser útil para objetivos grandes (uma casa), mas custa dinheiro e exige que as prestações caibam no orçamento. O módulo Crédito e dívida explica os fundamentos.",
    link: { label: "Módulo: Crédito e dívida", to: "/percursos/3-ciclo/credito-e-divida" },
    relatedIds: ["credit-02", "credit-06"],
    popular: true,
  },
  {
    id: "credit-02",
    category: "credit",
    question: "O que são prestações?",
    variations: [
      "o que sao prestacoes",
      "prestacao e o que",
      "como funcionam as prestacoes mensais",
      "pagar a prestações como funciona",
    ],
    keywords: ["prestacoes", "mensal", "pagar", "parcelas", "prazo"],
    answer:
      "Prestações são as parcelas em que se divide o pagamento de um crédito: em vez de devolver tudo de uma vez, pagas um valor fixo por mês durante um prazo. A prestação junta uma parte do capital e os juros do período.",
    link: { label: "Simulador de Crédito", to: "/ferramentas/credito" },
    relatedIds: ["credit-01", "credit-04"],
  },
  {
    id: "credit-03",
    category: "credit",
    question: "Comprar a prestações vale a pena?",
    variations: [
      "e bom comprar a prestacoes",
      "pagar algo em prestações e mau",
      "vale mais a pena poupar ou comprar a prestacoes",
      "sem juros em prestações compensa",
    ],
    keywords: ["prestacoes", "comprar", "vale", "poupar", "juros"],
    answer:
      "O ContaComigo não dá conselhos para o teu caso, mas ensina a pensar na questão: compra a prestações antecipa o gosto hoje e compromete o orçamento dos meses seguintes, e pode acrescentar juros ou custos. O módulo Comprar com cabeça treina exatamente estas decisões.",
    link: { label: "Módulo: Comprar com cabeça", to: "/percursos/2-ciclo/comprar-com-cabeca" },
    relatedIds: ["credit-04", "budget-14"],
  },
  {
    id: "credit-04",
    category: "credit",
    question: "Porque é que o crédito custa dinheiro?",
    variations: [
      "porque pago juros no emprestimo",
      "porque o credito e caro",
      "custo do credito e o que",
      "porque devolver mais do que pedi",
    ],
    keywords: ["custo", "juros", "credito", "emprestimo", "pagar"],
    answer:
      "Quem empresta deixa de usar esse dinheiro e corre o risco de não ser pago; os juros são o preço desse serviço e desse risco. Quanto maior o risco ou o prazo, maior tende a ser a taxa. O simulador de Crédito mostra o custo total de um empréstimo.",
    link: { label: "Simulador de Crédito", to: "/ferramentas/credito" },
    relatedIds: ["credit-01", "interest-11"],
  },
  {
    id: "credit-05",
    category: "credit",
    question: "O que é a taxa de esforço?",
    variations: [
      "o que e taxa de esforco",
      "como sei se aguento com uma prestacao",
      "taxa de esforco como se calcula",
      "quanto do rendimento pode ir para prestacoes",
    ],
    keywords: ["taxa", "esforco", "prestacao", "rendimento", "percentagem"],
    answer:
      "A taxa de esforço compara as prestações mensais com o rendimento: prestações divididas pelo que recebes. Quando a taxa é alta, o orçamento fica apertado e qualquer imprevisto pode transformar o crédito em dívida difícil. O módulo Crédito, dívida e decisões responsáveis trabalha este conceito.",
    link: { label: "Módulo: Crédito, dívida e decisões responsáveis", to: "/percursos/secundario/credito-divida-e-decisoes-responsaveis" },
    relatedIds: ["credit-01", "credit-06"],
    popular: true,
  },
  {
    id: "credit-06",
    category: "credit",
    question: "O que é a dívida?",
    variations: [
      "o que e divida",
      "divida e o que",
      "estou em divida o que significa",
      "o que sao dividas",
    ],
    keywords: ["divida", "dever", "pagar", "credito", "acumular"],
    answer:
      "Dívida é o dinheiro que deves e ainda não pagaste, normalmente com juros a correr. Uma dívida pequena e controlada pode ser uma ferramenta; dívidas acumuladas, sobretudo com taxas altas, tornam-se difíceis de reverter. O percurso ensina a reconhecer os sinais.",
    link: { label: "Módulo: Crédito e dívida", to: "/percursos/3-ciclo/credito-e-divida" },
    relatedIds: ["credit-07", "credit-05"],
  },
  {
    id: "credit-07",
    category: "credit",
    question: "O que diz o percurso sobre gerir dívidas existentes?",
    variations: [
      "como pagar dividas mais rapido",
      "estrategias para sair das dividas",
      "por onde comeco a pagar o que devo",
      "bola de neve e avalanche o que e",
    ],
    keywords: ["dividas", "gerir", "estrategias", "prioridade", "juros"],
    answer:
      "O percurso secundário apresenta duas estratégias conhecidas: a bola de neve (pagar primeiro as dívidas mais pequenas, para ganhar motivação) e a avalanche (pagar primeiro as de taxa mais alta, para poupar juros). São formas diferentes de ordenar os pagamentos.",
    link: { label: "Módulo: Crédito, dívida e decisões responsáveis", to: "/percursos/secundario/credito-divida-e-decisoes-responsaveis" },
    relatedIds: ["credit-06", "credit-05"],
  },
  {
    id: "credit-08",
    category: "credit",
    question: "O que é um crédito à habitação?",
    variations: [
      "credito a casa e o que",
      "como funciona emprestimo para casa",
      "emprestimo habitação como funciona",
      "comprar casa a credito como e",
    ],
    keywords: ["credito", "habitacao", "casa", "prazo", "prestacao"],
    answer:
      "É um empréstimo de valor elevado, pago a prazos muito longos (várias dezenas de anos), destinado a comprar casa. Por durar tanto, os juros acumulados podem chegar a somas grandes — o módulo Habitação e grandes decisões mostra a dimensão real destes números.",
    link: { label: "Módulo: Habitação e grandes decisões", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["housing-retirement-01", "credit-04"],
  },
  {
    id: "credit-09",
    category: "credit",
    question: "O que é a entrada de um crédito?",
    variations: [
      "o que e a entrada na casa",
      "entrada e o que num emprestimo",
      "quanto tenho de dar à entrada",
      "para que serve a entrada",
    ],
    keywords: ["entrada", "inicial", "credito", "casa", "valor"],
    answer:
      "A entrada é a parte do preço que pagas logo, do teu bolso; o crédito cobre o resto. Uma entrada maior significa pedir menos emprestado — e por isso pagar menos juros no total. É uma das conclusões do módulo sobre habitação.",
    link: { label: "Módulo: Habitação e grandes decisões", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["credit-08", "budget-11"],
  },
  {
    id: "credit-10",
    category: "credit",
    question: "Posso pedir dinheiro emprestado à família?",
    variations: [
      "emprestimo de familia e boa ideia",
      "pedir dinheiro a familiares como funciona",
      "e melhor pedir emprestado a familia ou ao banco",
      "emprestar dinheiro entre amigos e boa ideia",
    ],
    keywords: ["familia", "emprestimo", "amigos", "acordos", "confiança"],
    answer:
      "Empréstimos entre pessoas próximas não têm juros de banco, mas têm outro risco: podem magoar relações se algo correr mal. O percurso sugere tratar qualquer empréstimo com seriedade — combinar prazos por escrito e honrar o combinado.",
    link: { label: "Módulo: Crédito e dívida", to: "/percursos/3-ciclo/credito-e-divida" },
    relatedIds: ["credit-01", "credit-06"],
  },
  {
    id: "credit-11",
    category: "credit",
    question: "O que é o custo total de um crédito?",
    variations: [
      "quanto custa no total um credito",
      "custo total do emprestimo e o que",
      "quanto pago a mais alem do que pedi",
      "total de juros num credito como vejo",
    ],
    keywords: ["custo", "total", "credito", "juros", "simulador"],
    answer:
      "O custo total é tudo o que vais pagar: o valor emprestado mais todos os juros e encargos ao longo do prazo. O simulador de Crédito mostra o total e a diferença para o que pediste — costuma surpreender quem vê pela primeira vez.",
    link: { label: "Simulador de Crédito", to: "/ferramentas/credito" },
    relatedIds: ["credit-04", "credit-02"],
  },
  {
    id: "credit-12",
    category: "credit",
    question: "Como sei se um crédito é demasiado para mim?",
    variations: [
      "sinais de que o credito e demasiado",
      "quando um emprestimo e arriscado",
      "quanto posso pedir emprestado",
      "credito responsavel como saber",
    ],
    keywords: ["responsavel", "arriscado", "taxa", "esforco", "sinais"],
    answer:
      "O ContaComigo não decide por ti, mas ensina os critérios: a prestação tem de caber no orçamento sem esmagar a poupança; a taxa de esforço não pode deixar o mês sem margem; e o objetivo tem de valer o custo total. O módulo do secundário monta este raciocínio.",
    link: { label: "Módulo: Crédito, dívida e decisões responsáveis", to: "/percursos/secundario/credito-divida-e-decisoes-responsaveis" },
    relatedIds: ["credit-05", "credit-11"],
  },
  {
    id: "credit-13",
    category: "credit",
    question: "O que são empréstimos rápidos e porque pedir atenção?",
    variations: [
      "credito rapido e seguro",
      "emprestimos rapidos online sao confiaveis",
      "microcreditos e o que",
      "dinheiro rapido online vale a pena",
    ],
    keywords: ["rapido", "online", "emprestimo", "juros", "atencao"],
    answer:
      "Empréstimos rápidos prometem dinheiro imediato, mas costumam cobrar taxas muito altas e penalizações pesadas por atraso — transformam-se em dívidas difíceis de sair. O módulo de crédito do secundário mostra exemplos destes custos escondidos.",
    link: { label: "Módulo: Crédito, dívida e decisões responsáveis", to: "/percursos/secundario/credito-divida-e-decisoes-responsaveis" },
    relatedIds: ["credit-04", "security-04"],
  },
  {
    id: "credit-14",
    category: "credit",
    question: "O que é o spread?",
    variations: [
      "o que significa spread",
      "spread e o que no credito",
      "porque o meu juro e maior que a taxa inicial",
      "spread no emprestimo como funciona",
    ],
    keywords: ["spread", "taxa", "credito", "margem", "banco"],
    answer:
      "O spread é a margem que o banco acrescenta à taxa base num crédito: a tua taxa final é a soma dos dois. Como entra no cálculo da prestação, diferenças pequenas de spread mudam o custo total de forma significativa em prazos longos.",
    link: { label: "Módulo: Habitação e grandes decisões", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["credit-08", "interest-14"],
  },
];
