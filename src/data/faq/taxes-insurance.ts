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
      "Impostos são uma parte do rendimento ou dos preços que vai para o Estado, para financiar serviços de todos: escolas, hospitais, estradas e segurança. É um custo a considerar em qualquer orçamento — o salário que chega já vem depois de impostos.",
    link: { label: "Módulo: Impostos e sistema financeiro", to: "/percursos/secundario/impostos-e-sistema-financeiro" },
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
      "O IRS é o imposto sobre o rendimento das pessoas: uma parte do que ganhas vai para o Estado, em escalões (quem ganha mais, contribui com percentagem maior). O módulo Impostos, rendimentos e proteção do percurso Adultos mostra como funciona.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
    link: { label: "Módulo: Impostos e sistema financeiro", to: "/percursos/secundario/impostos-e-sistema-financeiro" },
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
      "O salário bruto é o valor total antes de descontos; o líquido é o que cai na conta depois dos impostos e da Segurança Social. A diferença entre os dois costuma ser significativa — o módulo do percurso Adultos mostra uma folha de pagamento exemplo.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
      "Do salário bruto descontam-se, em regra, a contribuição para a Segurança Social (que financia proteções como saúde e reforma) e o IRS. O resultado é o líquido. No módulo Impostos, rendimentos e proteção podes ver a decomposição completa.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
      "Os impostos financiam serviços partilhados por todos: escolas, hospitais, estradas, segurança e apoios sociais. O módulo Impostos e sistema financeiro segue o percurso do dinheiro dos impostos até aos serviços.",
    link: { label: "Módulo: Impostos e sistema financeiro", to: "/percursos/secundario/impostos-e-sistema-financeiro" },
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
      "A Segurança Social é um sistema de proteção a que todos contribuem enquanto trabalham e de que todos podem precisar: apoios na doença, no desemprego e na reforma. É um dos descontos do salário — uma poupança coletiva para situações difíceis.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
      "O ContaComigo não aconselha sobre o teu caso, mas ensina o raciocínio: um seguro protege contra custos que não conseguirias suportar sozinho. Alguns seguros são exigidos por lei (como o dos veículos); outros dependem da avaliação dos teus riscos. É um tema do módulo de proteção.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-08", "taxes-09"],
  },
  {
    id: "taxes-11",
    category: "taxes-insurance",
    question: "O que é uma folha de pagamento?",
    variations: [
      "o que e o recibo de vencimento",
      "folha salarial e o que",
      "como leio o meu recibo de salario",
      "o que aparece no recibo de vencimento",
    ],
    keywords: ["folha", "recibo", "vencimento", "salario", "descontos"],
    answer:
      "A folha de pagamento (ou recibo de vencimento) documenta o salário: valor bruto, cada desconto (Segurança Social, IRS) e o líquido a receber. Saber ler este documento é essencial para confirmar que estás a ser pago corretamente.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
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
      "No primeiro emprego é normal começar por valores mais baixos: menos experiência e funções iniciais. O módulo Finanças pessoais e o primeiro rendimento foca-se exatamente nessa fase: como organizar o primeiro salário, mesmo quando é modesto.",
    link: { label: "Módulo: Finanças pessoais e o primeiro rendimento", to: "/percursos/secundario/financas-pessoais-e-o-primeiro-rendimento" },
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
      "Nos impostos progressivos, a percentagem paga aumenta com o rendimento, em degraus chamados escalões: rendimentos mais altos contribuem com taxas maiores (aplicadas por partes, não sobre tudo). O módulo de impostos do secundário explica a lógica sem complicar.",
    link: { label: "Módulo: Impostos e sistema financeiro", to: "/percursos/secundario/impostos-e-sistema-financeiro" },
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
      "Quem tem rendimentos costuma ter obrigações de declaração, com prazos anuais — as regras concretas mudam ao longo do tempo, por isso o ContaComigo não detalha procedimentos. O importante é saber que a declaração existe, para que serve e que há prazos a cumprir.",
    link: { label: "Módulo: Impostos, rendimentos e proteção", to: "/percursos/adultos/impostos-rendimentos-e-protecao" },
    relatedIds: ["taxes-02", "taxes-01"],
  },
];
