import type { Course } from "../types";

/**
 * Percursos com aulas: cada ano de escolaridade com conteúdo e os Adultos.
 * É sobre esta lista que contam o progresso, as medalhas e os certificados.
 * A forma como aparecem no menu (agrupados por ciclo) está em `pathGroups.ts`.
 */
export const courses: Course[] = [
  {
    id: "terceiro-ano",
    title: "3.º ano",
    description:
      "O que é o dinheiro, moedas e notas, preciso ou quero, o mealheiro, comparar preços e os primeiros passos a poupar.",
    level: "1.º Ciclo · 3.º ano",
    order: 1,
    status: "available",
    goals: [
      "Perceber para que serve o dinheiro e de onde vem.",
      "Reconhecer moedas e notas de euro e contar o troco.",
      "Distinguir necessidades de desejos e fazer escolhas.",
      "Guardar dinheiro no mealheiro para um objetivo.",
      "Comprar com uma lista e comparar preços.",
    ],
  },
  {
    id: "quarto-ano",
    title: "4.º ano",
    description:
      "A história do dinheiro, o euro, formas de pagar, as despesas da família, o primeiro orçamento e para que servem os impostos.",
    level: "1.º Ciclo · 4.º ano",
    order: 2,
    status: "available",
    goals: [
      "Conhecer a história do dinheiro e o euro.",
      "Perceber as formas de pagar e o multibanco.",
      "Conhecer os rendimentos e as despesas da família.",
      "Fazer um primeiro orçamento e poupar primeiro.",
      "Perceber para que servem os impostos.",
    ],
  },
  {
    id: "quinto-ano",
    title: "5.º ano",
    description:
      "Bancos, contas e juros, o orçamento do mês, objetivos de poupança, como uma loja ganha dinheiro e os teus direitos ao comprar.",
    level: "2.º Ciclo · 5.º ano",
    order: 3,
    status: "available",
    goals: [
      "Perceber o que faz um banco e como funciona uma conta.",
      "Fazer o orçamento do mês e anotar as despesas.",
      "Definir objetivos de poupança e perceber os juros.",
      "Perceber como uma loja ganha dinheiro e os seus truques.",
      "Conhecer os direitos de quem compra.",
    ],
  },
  {
    id: "sexto-ano",
    title: "6.º ano",
    description:
      "Pagamentos digitais, compras online, decidir antes de comprar, juros simples, a inflação, o IVA e a publicidade nas redes e nos jogos.",
    level: "2.º Ciclo · 6.º ano",
    order: 4,
    status: "available",
    goals: [
      "Usar meios de pagamento digitais com segurança.",
      "Comprar online com cuidado.",
      "Decidir melhor antes de comprar.",
      "Calcular juros simples e perceber a inflação e o IVA.",
      "Reconhecer a publicidade nas redes sociais e nos jogos.",
    ],
  },
  {
    id: "setimo-ano",
    title: "7.º ano",
    description:
      "Tipos de rendimento, orçamento em Excel, extrato e tipos de conta, depósito a prazo, juros compostos, câmbio e proteção contra burlas.",
    level: "3.º Ciclo · 7.º ano",
    order: 5,
    status: "available",
    goals: [
      "Distinguir tipos de rendimento e de despesa.",
      "Montar um orçamento em Excel, com fórmulas e gráfico.",
      "Ler um extrato e conhecer os tipos de conta.",
      "Perceber depósitos a prazo, TANB, TANL e juros compostos.",
      "Reconhecer burlas e proteger os dados pessoais.",
    ],
  },
  {
    id: "oitavo-ano",
    title: "8.º ano",
    description:
      "Como funcionam as empresas e os preços, saldos e técnicas de venda, contratos e garantias, cartão de crédito, dívidas e seguros.",
    level: "3.º Ciclo · 8.º ano",
    order: 6,
    status: "available",
    goals: [
      "Perceber como uma empresa ganha dinheiro e forma os preços.",
      "Reconhecer saldos verdadeiros e técnicas de venda.",
      "Ler um contrato e usar a garantia.",
      "Saber quanto custam um cartão de crédito e uma compra a prestações.",
      "Perceber para que servem os seguros e o fundo de emergência.",
    ],
  },
  {
    id: "nono-ano",
    title: "9.º ano",
    description:
      "Impostos e fatura com NIF, salário bruto e líquido, Banco Central Europeu, ações, obrigações, risco e investimentos-milagre.",
    level: "3.º Ciclo · 9.º ano",
    order: 7,
    status: "available",
    goals: [
      "Perceber para que servem os impostos e quem os paga.",
      "Calcular o IVA e usar a fatura com NIF.",
      "Distinguir salário bruto e salário líquido.",
      "Comparar ações, obrigações e Certificados de Aforro.",
      "Avaliar o risco e reconhecer investimentos-milagre.",
    ],
  },
  {
    id: "decimo-ano",
    title: "10.º ano",
    description:
      "Viver sozinho, faturas da casa, arrendamento, carro ou transportes, cartão de crédito, descoberto, contas e débitos diretos.",
    level: "Ensino Secundário · 10.º ano",
    order: 8,
    status: "available",
    goals: [
      "Calcular quanto custa viver por conta própria.",
      "Ler faturas e comparar fornecedores.",
      "Conhecer o contrato de arrendamento, a caução e a renda.",
      "Perceber o custo do cartão de crédito e do descoberto bancário.",
      "Escolher um banco e controlar os débitos diretos.",
    ],
  },
  {
    id: "decimo-primeiro-ano",
    title: "11.º ano",
    description:
      "Tipos de crédito, TAEG e MTIC, crédito à habitação, taxa de esforço, garantias, incumprimento, contratos de trabalho e Segurança Social.",
    level: "Ensino Secundário · 11.º ano",
    order: 9,
    status: "available",
    goals: [
      "Comparar créditos pela TAEG e pelo MTIC.",
      "Simular um crédito à habitação e calcular a taxa de esforço.",
      "Saber o que fazer quando não se consegue pagar.",
      "Distinguir contratos de trabalho e recibos verdes.",
      "Perceber o que se desconta para a Segurança Social e para que serve.",
    ],
  },
  {
    id: "decimo-segundo-ano",
    title: "12.º ano",
    description:
      "IRS do princípio ao fim, impostos da casa e do carro, recibo de vencimento, reforma, fundos, seguros e criar um negócio.",
    level: "Ensino Secundário · 12.º ano",
    order: 10,
    status: "available",
    goals: [
      "Perceber como se calcula o IRS e entregar a declaração.",
      "Saber que impostos se pagam pela casa, pelo carro e pela poupança.",
      "Ler um recibo de vencimento completo.",
      "Comparar formas de investir e de preparar a reforma.",
      "Fazer um plano financeiro para os primeiros anos de vida adulta.",
    ],
  },
  {
    id: "adultos",
    title: "Adultos",
    description:
      "Começas do zero e avanças por níveis: dinheiro e banco, compras e trabalho, impostos e crédito, casa e família, investir, criar um negócio, reforma e heranças.",
    level: "Adultos · 18+ anos",
    order: 11,
    status: "available",
    goals: [
      "Fazer um orçamento, usar o banco com segurança e evitar burlas.",
      "Comprar com cabeça, ler um contrato de trabalho e o recibo de vencimento.",
      "Perceber os impostos, o crédito e as dívidas, e saber sair delas.",
      "Decidir entre arrendar e comprar casa, e organizar o dinheiro em família.",
      "Dar os primeiros passos a investir e a criar um negócio.",
      "Preparar a reforma e tratar de uma herança.",
    ],
  },
];
