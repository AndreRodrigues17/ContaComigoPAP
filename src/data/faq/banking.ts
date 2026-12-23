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
      "Um banco guarda o dinheiro das pessoas, permite fazer pagamentos e levantamentos, e empresta dinheiro a quem precisa. Quem pede emprestado paga juros.",
    link: { label: "Aula: O que faz um banco (5.º ano)", to: "/percursos/5-ano/o-que-faz-um-banco" },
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
      "É onde o teu dinheiro fica registado, com um número que só a tua conta tem. Serve para receberes o salário ou a mesada, pagares e levantares dinheiro. Podes ver todos os movimentos quando quiseres.",
    link: { label: "Aula: A conta bancária (5.º ano)", to: "/percursos/5-ano/a-conta-bancaria" },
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
      "Com o cartão de débito gastas dinheiro que já é teu: o valor sai logo da conta. Com o de crédito gastas dinheiro do banco, que pagas depois. Se não pagares tudo no prazo, pagas juros.",
    link: { label: "Aula: Meios de pagamento (6.º ano)", to: "/percursos/6-ano/meios-de-pagamento" },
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
      "Está ligado à tua conta: quando pagas ou levantas dinheiro, o valor sai logo do saldo. Se o saldo não chegar, o pagamento normalmente não passa.",
    link: { label: "Aula: Meios de pagamento (6.º ano)", to: "/percursos/6-ano/meios-de-pagamento" },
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
      "Deixa-te pagar com dinheiro emprestado pelo banco: compras hoje e pagas mais tarde, em regra no mês seguinte. Se não pagares tudo nessa altura, pagas juros sobre o que falta, e costumam ser altos.",
    link: { label: "Aula: O cartão de crédito (8.º ano)", to: "/percursos/8-ano/o-cartao-de-credito" },
    relatedIds: ["banking-03", "credit-04"],
  },
  {
    id: "banking-06",
    category: "banking",
    question: "O que é uma caixa automática (multibanco)?",
    variations: [
      "como levantar dinheiro no multibanco",
      "o que e um caixa eletronico",
      "levantar dinheiro como funciona",
      "posso levantar dinheiro em qualquer caixa",
    ],
    keywords: ["caixa", "eletronico", "levantar", "dinheiro", "cartao"],
    answer:
      "Uma caixa automática (o multibanco) deixa-te levantar dinheiro, ver o saldo e pagar serviços com o cartão e o PIN. Quando levantas dinheiro da tua conta com o cartão de débito, não pagas juros: o dinheiro já é teu.",
    link: { label: "Aula: O multibanco (4.º ano)", to: "/percursos/4-ano/o-multibanco" },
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
      "O IBAN é o número que identifica a tua conta, para o dinheiro chegar ao sítio certo numa transferência. Podes partilhá-lo com quem te vai pagar. Vai vendo o extrato: se aparecer um débito direto que não autorizaste, fala com o banco.",
    link: { label: "Aula: A conta bancária (5.º ano)", to: "/percursos/5-ano/a-conta-bancaria" },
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
      "Podes. No banco o dinheiro costuma estar mais seguro do que em casa, e algumas contas e depósitos pagam juros.",
    link: { label: "Aula: O banco paga-te? (5.º ano)", to: "/percursos/5-ano/o-banco-paga-te" },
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
      "São valores que o banco cobra por certos serviços, como a manutenção da conta, o cartão ou algumas transferências. Estão todas no preçário do banco. Se as conheceres antes, evitas surpresas no extrato.",
    link: { label: "Aula: Comissões (7.º ano)", to: "/percursos/7-ano/comissoes" },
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
      "Sim. Se um banco tiver problemas, existe um fundo que protege os depósitos até 100 000 € por pessoa em cada banco. Por isso, guardar as poupanças no banco costuma ser mais seguro do que guardá-las em casa.",
    link: { label: "Aula: O que faz um banco (5.º ano)", to: "/percursos/5-ano/o-que-faz-um-banco" },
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
      "É passar dinheiro de uma conta para outra, com o IBAN. Uma transferência normal pode demorar algumas horas ou dias, e uma imediata chega em segundos. Confirma o IBAN antes de autorizares, porque depois é difícil voltar atrás.",
    link: { label: "Aula: A conta bancária (5.º ano)", to: "/percursos/5-ano/a-conta-bancaria" },
    relatedIds: ["banking-07", "security-05"],
  },
  {
    id: "banking-12",
    category: "banking",
    question: "Como escolher um banco?",
    variations: [
      "como escolher um banco",
      "qual o melhor banco para jovens",
      "o que ver antes de abrir conta",
      "critérios para escolher conta bancaria",
    ],
    keywords: ["escolher", "banco", "critérios", "comissoes", "servicos"],
    answer:
      "O ContaComigo não recomenda bancos. Compara as comissões, os serviços incluídos, a facilidade de uso e o apoio que cada um dá, e vê o que combina com a tua situação.",
    link: { label: "Aula: Escolher um banco (10.º ano)", to: "/percursos/10-ano/escolher-um-banco" },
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
      "É uma conta feita para guardar dinheiro e, por isso, costuma pagar alguns juros. Lê as regras antes de a abrires, sobretudo quando podes levantar o dinheiro.",
    link: { label: "Aula: Tipos de conta (7.º ano)", to: "/percursos/7-ano/tipos-de-conta" },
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
      "É a lista dos movimentos da tua conta: entradas, saídas, comissões e juros. Serve para confirmares se está tudo certo e para veres para onde vai o dinheiro.",
    link: { label: "Aula: O extrato bancário (7.º ano)", to: "/percursos/7-ano/o-extrato-bancario" },
    relatedIds: ["budget-15", "banking-09"],
  },
];
