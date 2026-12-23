/**
 * FAQ — Juros, poupança a prazo e inflação (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const interestInflationFaq: FaqEntry[] = [
  {
    id: "interest-01",
    category: "interest-inflation",
    question: "O que são juros?",
    variations: [
      "o que sao juros",
      "juro e o que",
      "o que significa taxa de juro",
      "como funcionam os juros",
    ],
    keywords: ["juros", "taxa", "percentagem", "render", "capital"],
    answer:
      "Juros são um valor extra, calculado como percentagem do capital. Se poupas, recebes juros (o dinheiro rende); se pedes emprestado, pagas juros. É por isso que a mesma taxa pode ser boa notícia numa poupança e má notícia num crédito.",
    link: { label: "Simulador de juros simples", to: "/ferramentas/juros-simples" },
    relatedIds: ["interest-02", "interest-03"],
    popular: true,
  },
  {
    id: "interest-02",
    category: "interest-inflation",
    question: "O que é o juro simples?",
    variations: [
      "juro simples como funciona",
      "como calculo juros simples",
      "formula do juro simples",
      "juros simples e o que",
    ],
    keywords: ["juro", "simples", "calculo", "formula", "capital"],
    answer:
      "No juro simples, os juros calculam-se sempre sobre o capital inicial e não se juntam a ele. Por exemplo: 100 € a 5% ao ano rendem 5 € todos os anos, sempre 5 €. O simulador de juros simples mostra a evolução ano a ano.",
    link: { label: "Simulador de juros simples", to: "/ferramentas/juros-simples" },
    relatedIds: ["interest-01", "interest-03"],
  },
  {
    id: "interest-03",
    category: "interest-inflation",
    question: "O que são juros compostos?",
    variations: [
      "juro composto como funciona",
      "o que e juros compostos",
      "juros sobre juros e o que",
      "porque dizem que juros compostos sao magicos",
    ],
    keywords: ["juros", "compostos", "capitalizacao", "exponencial", "crescer"],
    answer:
      "Nos juros compostos, os juros de cada período juntam-se ao capital e passam também a render. Por isso o dinheiro cresce cada vez mais depressa.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["interest-04", "interest-07"],
    popular: true,
  },
  {
    id: "interest-04",
    category: "interest-inflation",
    question: "Qual é a diferença entre juros simples e compostos?",
    variations: [
      "juros simples ou compostos qual a diferenca",
      "qual rende mais simples ou composto",
      "diferenca entre juro simples e juro composto",
      "porque o composto rende mais",
    ],
    keywords: ["diferenca", "simples", "compostos", "rende", "capital"],
    answer:
      "No juro simples só o capital inicial rende, sempre o mesmo valor por período. No composto, os juros acumulam e o total cresce cada vez mais. Com o mesmo valor e taxa, o composto acaba sempre acima do simples se o prazo for suficiente.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["interest-02", "interest-03"],
  },
  {
    id: "interest-05",
    category: "interest-inflation",
    question: "O que é a capitalização anual?",
    variations: [
      "capitalizacao anual e o que",
      "o que significa juros anuais",
      "capitalizado uma vez por ano como funciona",
      "juros capitalizados anualmente",
    ],
    keywords: ["capitalizacao", "anual", "periodo", "juros", "total"],
    answer:
      "Capitalização anual significa que os juros são calculados e somados ao capital uma vez por ano. No ano seguinte, rendem sobre o novo total. No simulador de juros compostos, a tabela mostra cada ano com os juros ganhos e o total acumulado.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["interest-03", "interest-06"],
  },
  {
    id: "interest-06",
    category: "interest-inflation",
    question: "Como funcionam os reforços mensais nos juros compostos?",
    variations: [
      "posso acrescentar dinheiro todos os meses",
      "aportes mensais como contam",
      "se depositar todos os meses os juros sao maiores",
      "deposito mensal no simulador como funciona",
    ],
    keywords: ["aportes", "mensais", "deposito", "compostos", "acrescentar"],
    answer:
      "Cada reforço soma-se ao que já lá está e começa a render a partir daí. Experimenta no simulador: põe 10 € por mês e vê o total ao fim de dez anos.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["interest-03", "housing-retirement-07"],
  },
  {
    id: "interest-07",
    category: "interest-inflation",
    question: "Porque é que o dinheiro cresce mais com o tempo?",
    variations: [
      "o tempo influencia os juros compostos",
      "porque comecar cedo e importante",
      "prazo afeta a poupanca como",
      "dez anos ou trinta anos de juros",
    ],
    keywords: ["tempo", "prazo", "crescer", "exponencial", "cedo"],
    answer:
      "Nos juros compostos o crescimento é acelerado: os juros de um ano rendem nos anos seguintes. Por isso, começar cedo com valores pequenos pode render mais do que começar tarde com valores maiores. O simulador de juros compostos deixa-te experimentar prazos diferentes.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["interest-03", "housing-retirement-06"],
  },
  {
    id: "interest-08",
    category: "interest-inflation",
    question: "O que é a inflação?",
    variations: [
      "o que e inflacao",
      "inflacao e o que",
      "porque sobem os precos todos os anos",
      "o que significa inflacao",
    ],
    keywords: ["inflacao", "precos", "subida", "poder", "compra"],
    answer:
      "É a subida geral dos preços ao longo do tempo. Quando os preços sobem, o mesmo dinheiro compra menos coisas: perde poder de compra.",
    link: { label: "Aula: Porque é que os preços sobem (6.º ano)", to: "/percursos/6-ano/porque-e-que-os-precos-sobem" },
    relatedIds: ["interest-09", "interest-10"],
    popular: true,
  },
  {
    id: "interest-09",
    category: "interest-inflation",
    question: "O que é o poder de compra?",
    variations: [
      "o que e poder de compra",
      "poder de compra significa o que",
      "porque compro menos com o mesmo dinheiro",
      "o dinheiro vale menos porque",
    ],
    keywords: ["poder", "compra", "inflacao", "valer", "precos"],
    answer:
      "Poder de compra é aquilo que o teu dinheiro consegue comprar. Com a inflação, o mesmo valor compra menos ao longo dos anos: 100 € hoje não compram o que compravam há dez anos. O simulador de inflação mostra-te essa perda de valor ao longo do tempo.",
    link: { label: "Simulador de inflação", to: "/ferramentas/inflacao" },
    relatedIds: ["interest-08", "investing-07"],
  },
  {
    id: "interest-10",
    category: "interest-inflation",
    question: "A inflação afeta a minha poupança?",
    variations: [
      "o dinheiro guardado perde valor",
      "poupança e inflacao como se relacionam",
      "os juros compensam a inflacao",
      "porque poupar parado pode perder valor",
    ],
    keywords: ["inflacao", "poupanca", "perder", "valor", "juros"],
    answer:
      "Sim. Se a inflação for maior do que os juros que recebes, tens o mesmo dinheiro ou mais, mas consegues comprar menos. Compara sempre a taxa da poupança com a inflação.",
    link: { label: "Simulador de inflação", to: "/ferramentas/inflacao" },
    relatedIds: ["interest-08", "interest-09"],
  },
  {
    id: "interest-11",
    category: "interest-inflation",
    question: "Quem paga juros e quem recebe juros?",
    variations: [
      "quem ganha com os juros",
      "eu pago ou recebo juros",
      "quando pago juros",
      "quando recebo juros",
    ],
    keywords: ["paga", "recebe", "juros", "emprestimo", "poupanca"],
    answer:
      "Regra simples: quem poupa recebe juros (o dinheiro rende) e quem pede emprestado paga juros (o empréstimo custa). Como um banco faz as duas coisas, paga-te menos pelos teus depósitos do que cobra pelos empréstimos. É assim que ganha uma parte do seu dinheiro.",
    link: { label: "Aula: Pedir emprestado custa (5.º ano)", to: "/percursos/5-ano/pedir-emprestado-custa" },
    relatedIds: ["interest-01", "credit-04"],
  },
  {
    id: "interest-12",
    category: "interest-inflation",
    question: "Como se calcula o juro de um empréstimo?",
    variations: [
      "calcular juros de emprestimo",
      "quanto custa pedir dinheiro emprestado",
      "como vejo o custo de um credito",
      "juros do emprestimo como saber",
    ],
    keywords: ["calcular", "emprestimo", "credito", "custo", "juros"],
    answer:
      "O custo de um empréstimo depende do valor, da taxa e do prazo: quanto mais tempo ou taxa, mais juros pagas no total. O simulador de crédito mostra o custo total e a prestação para experimentares valores diferentes sem riscos.",
    link: { label: "Simulador de crédito", to: "/ferramentas/credito" },
    relatedIds: ["credit-04", "credit-02"],
  },
  {
    id: "interest-13",
    category: "interest-inflation",
    question: "O que é o capital inicial?",
    variations: [
      "o que e capital",
      "capital significa o que",
      "capital inicial nos juros",
      "qual e a diferenca entre capital e juros",
    ],
    keywords: ["capital", "inicial", "deposito", "juros", "total"],
    answer:
      "Capital é o dinheiro base sobre o qual os juros são calculados, ou seja, o valor inicial que poupas ou pedes emprestado. No simulador de juros simples, é o primeiro campo.",
    link: { label: "Simulador de juros simples", to: "/ferramentas/juros-simples" },
    relatedIds: ["interest-01", "interest-02"],
  },
  {
    id: "interest-14",
    category: "interest-inflation",
    question: "O que é a taxa de juro?",
    variations: [
      "o que significa taxa de juro",
      "taxa de juro e percentagem de que",
      "5 por cento de juros significa o que",
      "como leio a taxa de juros",
    ],
    keywords: ["taxa", "juro", "percentagem", "anual", "capital"],
    answer:
      "A taxa de juro é a percentagem que diz quanto o dinheiro rende (ou custa) por período, normalmente por ano. Uma taxa de 5% significa 5 € por cada 100 €, por ano. Atenção: se a taxa for mensal, o custo anual é muito maior. Confirma sempre o período.",
    link: { label: "Simulador de juros simples", to: "/ferramentas/juros-simples" },
    relatedIds: ["interest-01", "interest-13"],
  },
  {
    id: "interest-15",
    category: "interest-inflation",
    question: "Para que serve a regra dos 72?",
    variations: [
      "o que e a regra do 72",
      "regra de 72 como funciona",
      "quanto tempo ate duplicar o dinheiro",
      "quando o meu dinheiro dobra de valor",
    ],
    keywords: ["regra", "72", "duplicar", "tempo", "dobrar"],
    answer:
      "A regra dos 72 é um truque de cálculo rápido: divide 72 pela taxa anual e obténs, aproximadamente, os anos que o dinheiro demora a duplicar. A 6%, cerca de 12 anos. É uma estimativa. Para o valor exato, usa o simulador de juros compostos.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["interest-03", "interest-07"],
  },
  {
    id: "interest-16",
    category: "interest-inflation",
    question: "Poupar dá mais que não gastar?",
    variations: [
      "e melhor poupar ou nao gastar",
      "poupar vale a pena mesmo com juros baixos",
      "guardar dinheiro compensa",
      "nao gastar e o mesmo que poupar",
    ],
    keywords: ["poupar", "nao gastar", "compensa", "juros", "habito"],
    answer:
      "Andam juntos. Quando não gastas, o dinheiro fica livre. Quando o poupas, dás-lhe um destino e pode render. Ter dinheiro de parte evita que peças crédito numa emergência.",
    link: { label: "Aula: O mealheiro (3.º ano)", to: "/percursos/3-ano/o-mealheiro" },
    relatedIds: ["basics-06", "budget-11"],
  },
];
