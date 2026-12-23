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
      "É receber dinheiro agora e devolvê-lo depois, com juros. Pode ajudar numa compra grande, como uma casa, mas fica mais caro e as prestações têm de caber no orçamento.",
    link: { label: "Aula: Tipos de crédito (11.º ano)", to: "/percursos/11-ano/tipos-de-credito" },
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
      "São as partes em que se divide o pagamento de um crédito. Em vez de devolveres tudo de uma vez, pagas um valor por mês. Cada prestação tem uma parte do dinheiro que pediste e os juros desse período.",
    link: { label: "Simulador de crédito", to: "/ferramentas/credito" },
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
      "Depende do caso, e o ContaComigo não te diz o que fazer. Comprar a prestações dá-te a coisa hoje, mas prende uma parte do orçamento dos meses seguintes e pode trazer juros. Compara sempre o total com o preço a pronto.",
    link: { label: "Aula: Comprar a prestações (8.º ano)", to: "/percursos/8-ano/comprar-a-prestacoes" },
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
      "Quem empresta deixa de usar esse dinheiro e corre o risco de não ser pago; os juros são o preço desse serviço e desse risco. Quanto maior o risco ou o prazo, maior tende a ser a taxa. O simulador de crédito mostra o custo total de um empréstimo.",
    link: { label: "Simulador de crédito", to: "/ferramentas/credito" },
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
      "Mostra que parte do que recebes vai para prestações: divides as prestações do mês pelo rendimento. Se for alta, o orçamento fica apertado e um imprevisto pode deixar-te sem conseguir pagar.",
    link: { label: "Aula: Taxa de esforço (11.º ano)", to: "/percursos/11-ano/taxa-de-esforco" },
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
      "É dinheiro que deves e ainda não pagaste, em geral com juros. Se juntares várias dívidas, sobretudo com taxas altas, fica difícil pagá-las.",
    link: { label: "Aula: O que é uma dívida (8.º ano)", to: "/percursos/8-ano/o-que-e-uma-divida" },
    relatedIds: ["credit-07", "credit-05"],
  },
  {
    id: "credit-07",
    category: "credit",
    question: "Como pagar várias dívidas?",
    variations: [
      "o que diz o percurso sobre gerir dividas existentes",
      "como pagar dividas mais rapido",
      "estrategias para sair das dividas",
      "por onde comeco a pagar o que devo",
      "bola de neve e avalanche o que e",
    ],
    keywords: ["dividas", "gerir", "estrategias", "prioridade", "juros"],
    answer:
      "Há duas estratégias conhecidas. Na bola de neve, pagas primeiro a dívida mais pequena, para ganhares ânimo. Na avalanche, pagas primeiro a que tem a taxa mais alta, para poupares nos juros.",
    link: { label: "Aula: Crédito, empréstimos e dívidas (Adultos)", to: "/percursos/adultos/credito-emprestimos-e-dividas" },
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
      "É um empréstimo para comprar casa, de valor alto e pago ao longo de muitos anos. Como dura tanto tempo, o total de juros pode ser muito grande.",
    link: { label: "Aula: Habitação e grandes decisões (Adultos)", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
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
      "É a parte do preço que pagas logo, do teu bolso. O crédito cobre o resto. Se deres uma entrada maior, pedes menos emprestado e pagas menos juros no total.",
    link: { label: "Aula: Habitação e grandes decisões (Adultos)", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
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
      "Podes, mas combina tudo antes: quanto é, quando devolves e como. Escreve o que ficou combinado e cumpre. Um empréstimo que corre mal pode estragar uma relação.",
    link: { label: "Aula: Dinheiro e amigos (5.º ano)", to: "/percursos/5-ano/dinheiro-e-amigos" },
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
      "O custo total é tudo o que vais pagar: o valor emprestado mais todos os juros e encargos ao longo do prazo. O simulador de crédito mostra o total e a diferença para o que pediste.",
    link: { label: "Simulador de crédito", to: "/ferramentas/credito" },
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
      "Não decidimos por ti, mas há perguntas que ajudam. A prestação cabe no orçamento e ainda deixa margem para poupar? O que vais comprar vale o custo total do crédito, e não só o preço?",
    link: { label: "Aula: Taxa de esforço (11.º ano)", to: "/percursos/11-ano/taxa-de-esforco" },
    relatedIds: ["credit-05", "credit-11"],
  },
  {
    id: "credit-13",
    category: "credit",
    question: "O que são empréstimos rápidos e porque é preciso cuidado?",
    variations: [
      "credito rapido e seguro",
      "emprestimos rapidos online sao confiaveis",
      "microcreditos e o que",
      "dinheiro rapido online vale a pena",
    ],
    keywords: ["rapido", "online", "emprestimo", "juros", "atencao"],
    answer:
      "Prometem dinheiro na hora, mas costumam ter taxas muito altas e penalizações pesadas se te atrasares. É fácil ficares com uma dívida de que custa sair.",
    link: { label: "Aula: Sobre-endividamento (11.º ano)", to: "/percursos/11-ano/sobre-endividamento" },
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
    link: { label: "Aula: Habitação e grandes decisões (Adultos)", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["credit-08", "interest-14"],
  },
];
