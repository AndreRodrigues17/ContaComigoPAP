/**
 * FAQ — Orçamento e gestão do dinheiro (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const budgetFaq: FaqEntry[] = [
  {
    id: "budget-01",
    category: "budget",
    question: "O que é um orçamento?",
    variations: [
      "o que e orcamento",
      "para que serve um orcamento",
      "orcamento e o que",
      "o que significa fazer orcamento",
    ],
    keywords: ["orcamento", "receitas", "despesas", "planear", "saldo"],
    answer:
      "Um orçamento é um plano que compara o que recebes (receitas) com o que gastas (despesas) num período, como um mês. Serve para saberes para onde vai o teu dinheiro e decidir com calma antes que ele desapareça.",
    link: { label: "Simulador de orçamento", to: "/ferramentas/orcamento" },
    relatedIds: ["budget-06", "budget-02"],
    popular: true,
  },
  {
    id: "budget-02",
    category: "budget",
    question: "O que são receitas?",
    variations: [
      "o que sao receitas",
      "receita e o que",
      "exemplos de receitas",
      "o que conta como rendimento",
    ],
    keywords: ["receitas", "rendimento", "entrada", "salario", "mesada"],
    answer:
      "São todo o dinheiro que entra: o salário, a mesada, pequenos trabalhos ou juros.",
    link: { label: "Aula: Entradas e saídas (5.º ano)", to: "/percursos/5-ano/entradas-e-saidas" },
    relatedIds: ["budget-03", "budget-01"],
  },
  {
    id: "budget-03",
    category: "budget",
    question: "O que são despesas fixas?",
    variations: [
      "o que sao despesas fixas",
      "despesa fixa e o que",
      "exemplos de despesas fixas",
      "o que muda todos os meses de valor igual",
    ],
    keywords: ["despesas", "fixas", "mensal", "renda", "prestacao"],
    answer:
      "Despesas fixas são as que pagas todos os meses com um valor igual ou muito parecido: a renda, uma prestação ou um passe. Como são previsíveis, são as primeiras a reservar num orçamento.",
    link: { label: "Simulador de orçamento", to: "/ferramentas/orcamento" },
    relatedIds: ["budget-04", "budget-01"],
  },
  {
    id: "budget-04",
    category: "budget",
    question: "O que são despesas variáveis?",
    variations: [
      "o que sao despesas variaveis",
      "despesa variavel e o que",
      "exemplos de despesas variaveis",
      "que despesas mudam de mes para mes",
    ],
    keywords: ["despesas", "variaveis", "mudam", "alimentacao", "lazer"],
    answer:
      "Despesas variáveis são as que mudam de valor de mês para mês, como a alimentação, os transportes ocasionais ou o lazer. Como oscilam, é aqui que costuma estar a margem para poupar mais ou menos.",
    link: { label: "Simulador de orçamento", to: "/ferramentas/orcamento" },
    relatedIds: ["budget-03", "budget-05"],
  },
  {
    id: "budget-05",
    category: "budget",
    question: "O que é o saldo do orçamento?",
    variations: [
      "o que e o saldo",
      "saldo e o que",
      "o que significa saldo positivo",
      "saldo negativo o que e",
    ],
    keywords: ["saldo", "receitas", "despesas", "positivo", "negativo"],
    answer:
      "O saldo é a diferença entre receitas e despesas. Se for positivo, sobra dinheiro e podes poupar. Se for negativo, gastaste mais do que recebeste e tens de ajustar. O simulador de orçamento calcula o saldo por ti.",
    link: { label: "Simulador de orçamento", to: "/ferramentas/orcamento" },
    relatedIds: ["budget-01", "budget-15"],
  },
  {
    id: "budget-06",
    category: "budget",
    question: "Como faço um orçamento simples?",
    variations: [
      "como fazer um orcamento",
      "como montar um orcamento passo a passo",
      "fazer orcamento simples como",
      "por onde comeco a organizar o meu dinheiro",
    ],
    keywords: ["orcamento", "fazer", "passos", "receitas", "despesas"],
    answer:
      "Escreve o que recebes e depois o que gastas, a começar pelas despesas fixas. Subtrai. Se sobrar, decide quanto queres poupar. Se faltar, vê o que podes cortar. O simulador de orçamento faz as contas por ti.",
    link: { label: "Aula: O orçamento do mês (5.º ano)", to: "/percursos/5-ano/o-orcamento-do-mes" },
    relatedIds: ["budget-01", "budget-07"],
    popular: true,
  },
  {
    id: "budget-07",
    category: "budget",
    question: "O que é o orçamento familiar?",
    variations: [
      "orcamento familiar e o que",
      "como organizar as contas de casa",
      "o que inclui um orcamento familiar",
      "gestao do dinheiro da familia",
    ],
    keywords: ["orcamento", "familia", "casa", "despesas", "renda"],
    answer:
      "Junta as receitas e as despesas de toda a casa: os rendimentos de quem trabalha, a renda ou a prestação, a alimentação, os transportes, a escola e o lazer.",
    link: { label: "Aula: Orçamento familiar (Adultos)", to: "/percursos/adultos/orcamento-familiar" },
    relatedIds: ["budget-08", "budget-06"],
  },
  {
    id: "budget-08",
    category: "budget",
    question: "Como organizo a minha mesada num plano?",
    variations: [
      "como dividir a mesada",
      "plano para o dinheiro da mesada",
      "como gerir a semanada",
      "dividir mesada entre guardar e gastar",
    ],
    keywords: ["mesada", "dividir", "plano", "guardar", "gastar", "partilhar"],
    answer:
      "Podes começar por dividi-la em partes: guardar para os teus objetivos, gastar no dia a dia e, se quiseres, partilhar.",
    link: { label: "Aula: O meu dinheiro (5.º ano)", to: "/percursos/5-ano/o-meu-dinheiro" },
    relatedIds: ["basics-08", "basics-05"],
  },
  {
    id: "budget-09",
    category: "budget",
    question: "O que é a taxa de poupança?",
    variations: [
      "o que e taxa de poupanca",
      "como calcular a percentagem que poupo",
      "taxa de poupanca e o que",
      "percentagem do rendimento que sobra",
    ],
    keywords: ["taxa", "poupanca", "percentagem", "saldo", "rendimento"],
    answer:
      "A taxa de poupança diz que percentagem do teu rendimento sobra depois das despesas. Por exemplo, se recebes 100 € e gastas 80 €, poupas 20%: divides o saldo pelo rendimento. O simulador de orçamento faz essa conta por ti.",
    link: { label: "Simulador de orçamento", to: "/ferramentas/orcamento" },
    relatedIds: ["budget-05", "budget-12"],
  },
  {
    id: "budget-10",
    category: "budget",
    question: "Devo pagar as despesas fixas primeiro?",
    variations: [
      "o que pagar primeiro no orcamento",
      "despesas fixas antes de gastar",
      "ordem de pagamento das contas",
      "como priorizar as minhas despesas",
    ],
    keywords: ["primeiro", "fixas", "prioridade", "pagar", "ordem"],
    answer:
      "Num orçamento equilibrado, as despesas fixas e essenciais ficam reservadas primeiro, porque são previsíveis e necessárias. O que sobrar pode ser dividido entre poupança e despesas variáveis, como lazer.",
    link: { label: "Aula: Despesas fixas, variáveis e ocasionais (7.º ano)", to: "/percursos/7-ano/despesas-fixas-variaveis-e-ocasionais" },
    relatedIds: ["budget-03", "budget-06"],
  },
  {
    id: "budget-11",
    category: "budget",
    question: "O que é um fundo de emergência?",
    variations: [
      "o que e fundo de emergencia",
      "para que serve o dinheiro de emergencia",
      "fundo de emergencia quanto guardar",
      "reserva de emergencia e o que",
    ],
    keywords: ["fundo", "emergencia", "reserva", "imprevistos", "meses"],
    answer:
      "É dinheiro guardado só para imprevistos, como uma reparação ou uma despesa de saúde. Assim não precisas de pedir emprestado. Uma referência comum é ter o equivalente a alguns meses de despesas essenciais.",
    link: { label: "Aula: Poupança e fundo de emergência (Adultos)", to: "/percursos/adultos/poupanca-e-fundo-de-emergencia" },
    relatedIds: ["basics-06", "budget-12"],
    popular: true,
  },
  {
    id: "budget-12",
    category: "budget",
    question: "Quanto devo poupar por mês?",
    variations: [
      "quanto poupar mensalmente",
      "qual e o valor certo para poupar",
      "quanto do salario devo guardar",
      "que percentagem poupar por mes",
    ],
    keywords: ["quanto", "poupar", "mes", "objetivo", "prazo"],
    answer:
      "Não há um valor certo para todos: depende do que recebes, do que gastas e do que queres. Escolhe um objetivo e um prazo, e vê quanto dá por mês. O simulador de poupança faz essa conta.",
    link: { label: "Simulador de poupança", to: "/ferramentas/poupanca" },
    relatedIds: ["budget-09", "basics-13"],
  },
  {
    id: "budget-13",
    category: "budget",
    question: "O que faço se sobrar dinheiro no fim do mês?",
    variations: [
      "o que fazer com dinheiro que sobra",
      "sobra dinheiro no fim do mes o que faço",
      "onde usar o dinheiro extra",
      "dinheiro a mais no orcamento",
    ],
    keywords: ["sobra", "extra", "poupar", "objetivo", "decidir"],
    answer:
      "Podes reforçar a poupança, chegar mais cedo a um objetivo ou guardar para imprevistos. Se decidires logo o que fazer com ele, é menos provável que se gaste sem dares por isso.",
    link: { label: "Simulador de poupança", to: "/ferramentas/poupanca" },
    relatedIds: ["budget-05", "budget-14"],
  },
  {
    id: "budget-14",
    category: "budget",
    question: "O que faço se o dinheiro não chegar até ao fim do mês?",
    variations: [
      "o dinheiro nao chega o que fazer",
      "acabei o dinheiro antes do mes",
      "gastei mais do que recebi e agora",
      "como equilibrar o orcamento negativo",
    ],
    keywords: ["nao chega", "negativo", "cortar", "ajustar", "despesas"],
    answer:
      "Vê primeiro para onde foi o dinheiro e procura despesas variáveis que possas reduzir. Evita tapar o buraco com crédito: o que falta este mês passa a ser uma dívida com juros.",
    link: { label: "Aula: O orçamento do mês (5.º ano)", to: "/percursos/5-ano/o-orcamento-do-mes" },
    relatedIds: ["budget-05", "credit-05"],
  },
  {
    id: "budget-15",
    category: "budget",
    question: "Como controlo as despesas do dia a dia?",
    variations: [
      "como acompanhar os meus gastos",
      "controlar despesas diarias como",
      "como saber para onde vai o meu dinheiro",
      "apontar gastos e util",
    ],
    keywords: ["controlar", "gastos", "apontar", "acompanhar", "habito"],
    answer:
      "Aponta tudo o que gastas durante duas semanas, num caderno ou no telemóvel. Depois usa o simulador de orçamento para organizares a lista e veres o saldo do mês.",
    link: { label: "Simulador de orçamento", to: "/ferramentas/orcamento" },
    relatedIds: ["budget-01", "budget-04"],
  },
  {
    id: "budget-16",
    category: "budget",
    question: "O que é a gestão do dinheiro no dia a dia?",
    variations: [
      "o que e gestao do dinheiro",
      "gestao de financas pessoais e o que",
      "como gerir o meu dinheiro",
      "gerir melhor o que ganho",
    ],
    keywords: ["gestao", "dinheiro", "financas", "habitos", "planeamento"],
    answer:
      "É o que fazes com o dinheiro todos os dias: planear, apontar o que gastas, corrigir o plano e poupar.",
    link: { label: "Aula: O orçamento do mês (5.º ano)", to: "/percursos/5-ano/o-orcamento-do-mes" },
    relatedIds: ["budget-06", "budget-15"],
  },
];
