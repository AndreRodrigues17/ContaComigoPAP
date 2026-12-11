/**
 * FAQ — Bancos, contas e cartões (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const bankingFaq: FaqEntry[] = [
  {
    id: "banking-01",
    category: "banking",
    question: "O que é um banco?",
    variations: [
      "o que e um banco",
      "para que serve um banco",
      "banco e o que",
      "qual e a funcao dos bancos",
    ],
    keywords: ["banco", "conta", "guardar", "dinheiro", "servicos"],
    answer:
      "Um banco é uma instituição que guarda o dinheiro das pessoas em segurança, permite pagamentos e levantamentos, e empresta dinheiro a quem precisa (cobrando juros). O módulo Bancos e contas bancárias do 3.º Ciclo explica os serviços essenciais.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-02", "banking-03"],
    popular: true,
  },
  {
    id: "banking-02",
    category: "banking",
    question: "O que é uma conta bancária?",
    variations: [
      "o que e uma conta bancaria",
      "conta no banco como funciona",
      "para que serve abrir conta",
      "conta de deposito e o que",
    ],
    keywords: ["conta", "bancaria", "abrir", "guardar", "iban"],
    answer:
      "Uma conta bancária é onde o teu dinheiro fica registado em segurança, com um número único de identificação. Permite receber salário ou mesada, pagar e levantar dinheiro. Cada conta tem o seu movimento registado, que podes consultar a qualquer momento.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-01", "banking-08"],
  },
  {
    id: "banking-03",
    category: "banking",
    question: "Qual é a diferença entre cartão de débito e cartão de crédito?",
    variations: [
      "cartao de debito ou cartao de credito",
      "diferenca entre debito e credito",
      "como funciona cartao de credito",
      "o que faz um cartao de debito",
    ],
    keywords: ["cartao", "debito", "credito", "diferenca", "pagamento"],
    answer:
      "O cartão de débito gasta dinheiro que já é teu: o valor sai da tua conta na hora. O cartão de crédito gasta dinheiro do banco, que pagas depois — se pagares atrasado, acrescentam-se juros. É a diferença entre usar o que tens e pedir emprestado.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-04", "credit-03"],
    popular: true,
  },
  {
    id: "banking-04",
    category: "banking",
    question: "O que é um cartão de débito?",
    variations: [
      "como funciona o cartao de debito",
      "cartao debito e o que",
      "posso gastar mais do que tenho com cartao de debito",
      "pagar com cartao de debito como funciona",
    ],
    keywords: ["cartao", "debito", "conta", "pagar", "saldo"],
    answer:
      "O cartão de débito está ligado à tua conta bancária: quando pagas ou levantas dinheiro, o valor sai logo do teu saldo. Se o saldo não chegar, o pagamento normalmente não passa — é uma proteção contra gastar mais do que tens.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-03", "security-02"],
  },
  {
    id: "banking-05",
    category: "banking",
    question: "O que é um cartão de crédito?",
    variations: [
      "como funciona o cartao de credito",
      "cartao credito e o que",
      "porque e que o cartao de credito tem juros",
      "quando pago o cartao de credito",
    ],
    keywords: ["cartao", "credito", "emprestimo", "juros", "pagamento"],
    answer:
      "O cartão de crédito permite pagar com dinheiro emprestado pelo banco: compras hoje e pagas no mês seguinte. Se não pagares tudo nessa altura, o valor em falta rende juros, que costumam ser altos. Por isso exige ainda mais planeamento do que o débito.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-03", "credit-04"],
  },
  {
    id: "banking-06",
    category: "banking",
    question: "O que é um caixa eletrónico?",
    variations: [
      "como levantar dinheiro no multibanco",
      "o que e um caixa eletronico",
      "levantar dinheiro como funciona",
      "posso levantar dinheiro em qualquer caixa",
    ],
    keywords: ["caixa", "eletronico", "levantar", "dinheiro", "cartao"],
    answer:
      "Um caixa eletrónico é uma máquina que permite levantar dinheiro, consultar o saldo e pagar serviços usando o cartão e o código secreto (PIN). Levantar dinheiro da tua própria conta não custa juros — é o teu dinheiro a sair.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-04", "security-02"],
  },
  {
    id: "banking-07",
    category: "banking",
    question: "O que é o IBAN?",
    variations: [
      "o que significa iban",
      "iban para que serve",
      "quantos digitos tem o iban",
      "para que preciso do iban",
    ],
    keywords: ["iban", "conta", "transferencia", "identificar", "numero"],
    answer:
      "O IBAN é o número internacional que identifica a tua conta bancária, para que o dinheiro acerte sempre no destino numa transferência. É como o código de morada da tua conta: partilhas-o para receberes, nunca serve para te tirarem dinheiro sozinho.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-02", "security-05"],
  },
  {
    id: "banking-08",
    category: "banking",
    question: "Posso poupar dentro do banco?",
    variations: [
      "poupar no banco e melhor",
      "guardar dinheiro no banco ou em casa",
      "a conta pode render juros",
      "onde guardo melhor as poupancas",
    ],
    keywords: ["poupar", "banco", "casa", "juros", "seguranca"],
    answer:
      "Guardar no banco costuma ser mais seguro do que em casa (não se perde nem se rouba tão facilmente) e algumas contas ou depósitos rendem juros — o banco paga-te por lá deixares o dinheiro. O módulo Bancos e contas bancárias compara estas opções.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["interest-01", "banking-10"],
  },
  {
    id: "banking-09",
    category: "banking",
    question: "O que são comissões bancárias?",
    variations: [
      "o que sao comissoes do banco",
      "porque pago taxas ao banco",
      "custos bancarios e o que",
      "o banco cobra por o que",
    ],
    keywords: ["comissoes", "custos", "banco", "taxas", "manutencao"],
    answer:
      "Comissões são valores que alguns bancos cobram por certos serviços, como a manutenção de cartões ou transferências específicas. Devem estar sempre descritas no quadro de serviços. Saber quais existem ajuda a evitar surpresas no extrato.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["investing-06", "banking-02"],
  },
  {
    id: "banking-10",
    category: "banking",
    question: "É seguro ter dinheiro no banco?",
    variations: [
      "o banco pode perder o meu dinheiro",
      "seguranca do dinheiro no banco",
      "e fiavel guardar no banco",
      "o que acontece ao banco se falir",
    ],
    keywords: ["seguro", "banco", "dinheiro", "fundo", "protecao"],
    answer:
      "Os depósitos bancários têm proteção legal: existe um fundo que garante o dinheiro das pessoas até um determinado limite, mesmo se algo correr mal com o banco. É por isso que guardar poupanças no banco é, em regra, mais seguro do que guardá-las em casa.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-08", "security-01"],
  },
  {
    id: "banking-11",
    category: "banking",
    question: "O que é uma transferência bancária?",
    variations: [
      "como funciona uma transferencia",
      "transferencia entre contas e o que",
      "enviar dinheiro para outra conta como",
      "transferencia e imediata",
    ],
    keywords: ["transferencia", "conta", "enviar", "iban", "receber"],
    answer:
      "Uma transferência move dinheiro de uma conta para outra, identificada pelo IBAN. Pode ser ordinária (leva algum horas ou dias) ou imediata (chega em segundos). Confere sempre o IBAN antes de confirmar — transferido é transferido.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-07", "security-05"],
  },
  {
    id: "banking-12",
    category: "banking",
    question: "Que critérios devo conhecer sobre escolher serviços bancários?",
    variations: [
      "como escolher um banco",
      "qual o melhor banco para jovens",
      "o que ver antes de abrir conta",
      "critérios para escolher conta bancaria",
    ],
    keywords: ["escolher", "banco", "critérios", "comissoes", "servicos"],
    answer:
      "O ContaComigo não recomenda bancos específicos — isso depende da tua situação. O que o percurso ensina são os critérios a comparar: comissões, serviços incluídos, facilidade de uso e apoio. Com os critérios claros, a escolha fica mais fácil.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-09", "about-05"],
  },
  {
    id: "banking-13",
    category: "banking",
    question: "O que é uma conta de poupança?",
    variations: [
      "conta poupanca como funciona",
      "o que e uma conta de poupanca",
      "conta para guardar dinheiro rende",
      "diferenca entre conta a ordem e poupanca",
    ],
    keywords: ["conta", "poupanca", "juros", "reservar", "levantar"],
    answer:
      "Uma conta de poupança é uma conta feita para guardar dinheiro com menos tentação de gastar, e por isso costuma render alguns juros. Tem regras próprias de levantamento ou juros, que devem estar sempre claras antes de aderires.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["banking-08", "interest-01"],
  },
  {
    id: "banking-14",
    category: "banking",
    question: "O que é o extrato bancário?",
    variations: [
      "o que e o extrato da conta",
      "como vejo os movimentos da minha conta",
      "extrato bancario para que serve",
      "o que aparecem no extrato",
    ],
    keywords: ["extrato", "movimentos", "conta", "consultar", "historico"],
    answer:
      "O extrato é a lista dos movimentos da tua conta: entradas, saídas, comissões e juros. Servir para conferir se tudo está certo e perceber para onde vai o dinheiro. Compará-lo com o teu orçamento é um hábito saudável.",
    link: { label: "Módulo: Bancos e contas bancárias", to: "/percursos/3-ciclo/bancos-e-contas-bancarias" },
    relatedIds: ["budget-15", "banking-09"],
  },
];
