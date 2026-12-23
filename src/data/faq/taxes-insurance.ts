/**
 * FAQ — Impostos, descontos e seguros (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const taxesInsuranceFaq: FaqEntry[] = [
  {
    id: "taxes-01",
    category: "taxes-insurance",
    question: "O que são impostos?",
    variations: [
      "o que e imposto",
      "impostos e o que",
      "porque pago impostos",
      "o que significa pagar impostos",
    ],
    keywords: ["impostos", "pagar", "estado", "servicos", "percentagem"],
    answer:
      "Impostos são uma parte do rendimento ou dos preços que vai para o Estado, para financiar serviços de todos: escolas, hospitais, estradas e segurança. O salário que chega à conta já vem com o desconto do IRS feito.",
    link: { label: "Aula: Para que servem os impostos (9.º ano)", to: "/percursos/9-ano/para-que-servem-os-impostos" },
    relatedIds: ["taxes-02", "taxes-06"],
    popular: true,
  },
  {
    id: "taxes-02",
    category: "taxes-insurance",
    question: "O que é o IRS?",
    variations: [
      "o que significa irs",
      "irs e o que",
      "para que serve o irs",
      "quem paga irs",
    ],
    keywords: ["irs", "imposto", "rendimento", "salario", "declaracao"],
    answer:
      "É o imposto sobre o que as pessoas ganham. Funciona por escalões: quem ganha mais paga uma percentagem maior.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-01", "taxes-04"],
  },
  {
    id: "taxes-03",
    category: "taxes-insurance",
    question: "O que é o IVA?",
    variations: [
      "o que significa iva",
      "iva e o que",
      "porque o preco inclui iva",
      "que imposto pago quando compro",
    ],
    keywords: ["iva", "imposto", "consumo", "preco", "compras"],
    answer:
      "O IVA é o imposto sobre o consumo: está incluído no preço de quase tudo o que compras. Quando vês uma etiqueta de 10 €, já leva IVA dentro. É por isso que todos pagamos impostos, mesmo sem dar por isso.",
    link: { label: "Aula: O IVA (6.º ano)", to: "/percursos/6-ano/o-iva" },
    relatedIds: ["taxes-01", "basics-14"],
  },
  {
    id: "taxes-04",
    category: "taxes-insurance",
    question: "Qual é a diferença entre salário bruto e salário líquido?",
    variations: [
      "salario bruto ou liquido qual a diferenca",
      "o que chega de salario",
      "bruto significa o que",
      "liquido e o que no salario",
    ],
    keywords: ["bruto", "liquido", "salario", "descontos", "diferenca"],
    answer:
      "O bruto é o valor antes dos descontos. O líquido é o que chega à conta, depois do IRS e da Segurança Social.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-05", "taxes-02"],
    popular: true,
  },
  {
    id: "taxes-05",
    category: "taxes-insurance",
    question: "Que descontos vêm no salário?",
    variations: [
      "o que descontam do salario",
      "seguranca social desconta quanto",
      "porque o salario chega menor que o bruto",
      "o que e o desconto para a seguranca social",
    ],
    keywords: ["descontos", "salario", "seguranca", "social", "irs"],
    answer:
      "Em regra, o IRS e a contribuição para a Segurança Social, que paga, por exemplo, a reforma e os subsídios de doença e de desemprego. O que sobra é o salário líquido.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-04", "housing-retirement-05"],
  },
  {
    id: "taxes-06",
    category: "taxes-insurance",
    question: "Para que servem os impostos que pago?",
    variations: [
      "onde vao os meus impostos",
      "o que o estado faz com os impostos",
      "os impostos pagam o que",
      "para que e que servem os impostos",
    ],
    keywords: ["impostos", "estado", "servicos", "saude", "escola"],
    answer:
      "Pagam serviços que são de todos: escolas, hospitais, estradas, segurança e apoios sociais.",
    link: { label: "Aula: Para que servem os impostos (9.º ano)", to: "/percursos/9-ano/para-que-servem-os-impostos" },
    relatedIds: ["taxes-01", "taxes-03"],
  },
  {
    id: "taxes-07",
    category: "taxes-insurance",
    question: "O que é a Segurança Social?",
    variations: [
      "o que e seguranca social",
      "para que serve a seguranca social",
      "porque descontar para a seguranca social",
      "seguranca social e o que",
    ],
    keywords: ["seguranca", "social", "protecao", "reforma", "desconto"],
    answer:
      "A Segurança Social é um sistema de proteção a que todos contribuem enquanto trabalham e de que todos podem precisar: apoios na doença, no desemprego e na reforma. É um dos descontos do salário.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-05", "housing-retirement-05"],
  },
  {
    id: "taxes-08",
    category: "taxes-insurance",
    question: "O que é um seguro?",
    variations: [
      "o que e um seguro",
      "para que serve um seguro",
      "como funciona um seguro",
      "seguro e o que",
    ],
    keywords: ["seguro", "proteger", "risco", "premio", "imprevisto"],
    answer:
      "Um seguro é um acordo de proteção: pagas um valor regular (prémio) e, se acontecer o imprevisto coberto (um acidente, um dano), a seguradora suporta o custo grande. Serve para transformar um risco de custo enorme numa despesa pequena e previsível.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-09", "taxes-10"],
    popular: true,
  },
  {
    id: "taxes-09",
    category: "taxes-insurance",
    question: "Que tipos de seguro existem?",
    variations: [
      "que seguros posso ter",
      "tipos de seguros exemplos",
      "existe seguro para o que",
      "seguros comuns o que sao",
    ],
    keywords: ["seguros", "tipos", "saude", "casa", "auto"],
    answer:
      "Há seguros para muitos riscos: saúde, casa, veículos, vida ou viagens. Cada um cobre um conjunto de imprevistos específicos, descrito na apólice. O importante é perceber o que está coberto e o que não está, antes de decidir.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-08", "taxes-10"],
  },
  {
    id: "taxes-10",
    category: "taxes-insurance",
    question: "Vale a pena ter seguro?",
    variations: [
      "preciso de seguros",
      "e obrigatorio ter seguro",
      "seguro e despesa desnecessaria",
      "quando compensa um seguro",
    ],
    keywords: ["seguro", "vale", "obrigatorio", "risco", "protecao"],
    answer:
      "O ContaComigo não te diz se deves fazer um seguro. Serve para custos que não conseguirias pagar sozinho. Alguns são obrigatórios por lei, como o do carro. Os outros dependem dos teus riscos.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-08", "taxes-09"],
  },
  {
    id: "taxes-11",
    category: "taxes-insurance",
    question: "O que é um recibo de vencimento?",
    variations: [
      "o que e uma folha de pagamento",
      "o que e o recibo de vencimento",
      "folha salarial e o que",
      "como leio o meu recibo de salario",
      "o que aparece no recibo de vencimento",
    ],
    keywords: ["folha", "recibo", "vencimento", "salario", "descontos"],
    answer:
      "É o documento que explica o teu salário: o valor bruto, cada desconto e o líquido que recebes. Confere-o todos os meses, para veres se estás a ser pago corretamente.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-04", "taxes-05"],
  },
  {
    id: "taxes-12",
    category: "taxes-insurance",
    question: "Porque o salário do primeiro emprego parece pequeno?",
    variations: [
      "primeiro salario e baixo porquê",
      "ganho pouco no primeiro emprego normal",
      "o primeiro rendimento por que começa baixo",
      "esperar quanto no primeiro trabalho",
    ],
    keywords: ["primeiro", "emprego", "salario", "rendimento", "comeco"],
    answer:
      "É normal começar por valores mais baixos, porque ainda tens pouca experiência. E do salário bruto saem o IRS e a Segurança Social, por isso chega menos à conta do que o valor combinado.",
    link: { label: "Aula: O primeiro trabalho (9.º ano)", to: "/percursos/9-ano/o-primeiro-trabalho" },
    relatedIds: ["taxes-04", "budget-06"],
  },
  {
    id: "taxes-13",
    category: "taxes-insurance",
    question: "O que são escalões de rendimento?",
    variations: [
      "como funcionam os escaloes do irs",
      "escalao e o que nos impostos",
      "quem ganha mais paga mais porquê",
      "percentagem de irs que pago",
    ],
    keywords: ["escaloes", "irs", "rendimento", "percentagem", "progressivo"],
    answer:
      "São degraus de rendimento, cada um com a sua taxa. Quem ganha mais paga uma taxa maior, mas só sobre a parte que entra em cada degrau, e não sobre tudo.",
    link: { label: "Aula: Escalões de IRS (12.º ano)", to: "/percursos/12-ano/escaloes-de-irs" },
    relatedIds: ["taxes-02", "taxes-01"],
  },
  {
    id: "taxes-14",
    category: "taxes-insurance",
    question: "Preciso de fazer declaração de impostos?",
    variations: [
      "como funciona a declaracao de irs",
      "tenho de entregar declaracao",
      "quando se entrega a declaracao de impostos",
      "declaracao de rendimentos e obrigatoria",
    ],
    keywords: ["declaracao", "irs", "entregar", "prazo", "obrigacao"],
    answer:
      "Quem tem rendimentos costuma ter de entregar a declaração de IRS uma vez por ano, dentro do prazo. Há exceções e as regras mudam, por isso confirma no Portal das Finanças.",
    link: { label: "Aula: Impostos, rendimentos e proteção (Adultos)", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-02", "taxes-01"],
  },
];
