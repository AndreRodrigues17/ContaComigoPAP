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
    link: { label: "Simulador de Orçamento", to: "/ferramentas/orcamento" },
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
      "Receitas é todo o dinheiro que entra: o salário, a mesada, pequenos trabalhos ou juros que recebes. Num orçamento ficam do lado das entradas. O módulo Receitas e despesas mostra exemplos do dia a dia.",
    link: { label: "Módulo: Receitas e despesas", to: "/percursos/2-ciclo/receitas-e-despesas" },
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
    link: { label: "Simulador de Orçamento", to: "/ferramentas/orcamento" },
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
    link: { label: "Simulador de Orçamento", to: "/ferramentas/orcamento" },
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
      "O saldo é a diferença entre receitas e despesas. Se for positivo, sobra dinheiro — ótimo para poupar; se for negativo, gastaste mais do que recebeste e é preciso ajustar. O simulador de Orçamento calcula o saldo por ti.",
    link: { label: "Simulador de Orçamento", to: "/ferramentas/orcamento" },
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
      "Escreve tudo o que recebes, depois tudo o que gastas (fixas primeiro), e subtrai. Se sobrar, decide quanto queres poupar; se faltar, procura despesas para cortar. O módulo Fazer um orçamento simples guia-te, e o simulador de Orçamento faz as contas.",
    link: { label: "Módulo: Fazer um orçamento simples", to: "/percursos/2-ciclo/fazer-um-orcamento-simples" },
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
      "O orçamento familiar organiza as receitas e despesas de toda a casa: rendimentos de quem trabalha, renda ou prestação, alimentação, transportes, escola e lazer. O módulo Orçamento familiar do percurso Adultos trabalha exatamente isto.",
    link: { label: "Módulo: Orçamento familiar", to: "/percursos/adultos/orcamento-familiar" },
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
      "Uma boa forma de começar é dividir em três partes: guardar (para objetivos), gastar (do dia a dia) e, se quiseres, partilhar. O módulo O meu pequeno plano tem uma atividade para montares a tua divisão.",
    link: { label: "Módulo: O meu pequeno plano", to: "/percursos/1-ciclo/o-meu-pequeno-plano" },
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
      "A taxa de poupança diz que percentagem do teu rendimento sobra depois das despesas. Por exemplo, se recebes 100 € e gastas 80 €, poupas 20% — o saldo dividido pelo rendimento. O simulador de Orçamento mostra-a automaticamente.",
    link: { label: "Simulador de Orçamento", to: "/ferramentas/orcamento" },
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
    link: { label: "Módulo: Orçamento pessoal", to: "/percursos/3-ciclo/orcamento-pessoal" },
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
      "É um valor guardado só para imprevistos, como uma reparação ou uma despesa de saúde, para não precisares de pedir dinheiro emprestado. Uma referência comum é juntar o equivalente a alguns meses de despesas essenciais. O módulo Poupança e fundo de emergência explica como o construir.",
    link: { label: "Módulo: Poupança e fundo de emergência", to: "/percursos/adultos/poupanca-e-fundo-de-emergencia" },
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
      "Não há um valor único: depende do que recebes, das tuas despesas e dos teus objetivos. A forma prática é fazer ao contrário — define o objetivo, o prazo e divide: quanto preciso por mês? O simulador de Poupança faz exatamente esta conta.",
    link: { label: "Simulador de Poupança", to: "/ferramentas/poupanca" },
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
      "Dinheiro que sobra é uma oportunidade: podes reforçar a poupança, adiantar um objetivo ou reservar para imprevistos. Decidir isso de propósito (em vez de o deixar evaporar) é exatamente a vantagem de ter um orçamento.",
    link: { label: "Simulador de Poupança", to: "/ferramentas/poupanca" },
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
      "Começa por ver para onde foi o dinheiro e procura despesas variáveis que possas reduzir (lazer, extras). Evita cobrir o buraco com crédito fácil, porque transforma saldo negativo em dívida com juros. O módulo Orçamento pessoal tem estratégias para equilibrar.",
    link: { label: "Módulo: Orçamento pessoal", to: "/percursos/3-ciclo/orcamento-pessoal" },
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
      "Apontar (num caderno ou no telemóvel) tudo o que gastas durante duas semanas costuma ser revelador: quase sempre há surpresas. Com essa lista, o simulador de Orçamento ajuda-te a organizar por tipo e a ver o saldo do mês.",
    link: { label: "Simulador de Orçamento", to: "/ferramentas/orcamento" },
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
      "Gestão do dinheiro é o conjunto de hábitos com que tratas o que recebes: planear, acompanhar, ajustar e poupar. O módulo Orçamento e gestão do dinheiro do Ensino Secundário junta tudo o que aprendeste nos simuladores e aplica ao teu dia a dia.",
    link: { label: "Módulo: Orçamento e gestão do dinheiro", to: "/percursos/secundario/orcamento-e-gestao-do-dinheiro" },
    relatedIds: ["budget-06", "budget-15"],
  },
];
