/**
 * FAQ — Habitação, reforma e planeamento a longo prazo (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const housingRetirementFaq: FaqEntry[] = [
  {
    id: "housing-retirement-01",
    category: "housing-retirement",
    question: "Vale mais a pena arrendar ou comprar casa?",
    variations: [
      "e melhor alugar ou comprar casa",
      "arrendamento ou compra da habitação",
      "comprar casa compensa",
      "alugar casa e dinheiro perdido",
    ],
    keywords: ["arrendar", "comprar", "casa", "habitacao", "melhor"],
    answer:
      "Não há uma resposta para todos, e o ContaComigo não decide por ti. Depende do rendimento, da estabilidade e dos planos. Compara as duas contas: de um lado a renda, do outro a entrada, o crédito e as despesas da casa.",
    link: { label: "Aula: Habitação e grandes decisões (Adultos)", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["credit-08", "housing-retirement-03"],
    popular: true,
  },
  {
    id: "housing-retirement-02",
    category: "housing-retirement",
    question: "Que custos tem ter uma casa?",
    variations: [
      "além da prestação que custos tem a casa",
      "despesas de uma casa lista",
      "quanto custa manter uma casa",
      "custos fixos de habitação o que sao",
    ],
    keywords: ["custos", "casa", "despesas", "manutencao", "fixas"],
    answer:
      "Além da renda ou da prestação, há eletricidade, água, gás, condomínio, seguros, impostos e manutenção. Soma tudo antes de decidires.",
    link: { label: "Aula: Habitação e grandes decisões (Adultos)", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["housing-retirement-01", "budget-03"],
  },
  {
    id: "housing-retirement-03",
    category: "housing-retirement",
    question: "O que considerar antes de pedir crédito à habitação?",
    variations: [
      "cuidados antes de pedir credito para casa",
      "o que olhar num credito de casa",
      "prazo ideal para credito habitação",
      "como avaliar se aguento com a prestacao da casa",
    ],
    keywords: ["credito", "habitacao", "considerar", "prazo", "esforco"],
    answer:
      "Vê se a prestação cabe no orçamento, se o teu rendimento é estável e quanto tempo vais ficar a pagar. Prazos mais longos baixam a prestação, mas aumentam o total de juros.",
    link: { label: "Aula: Habitação e grandes decisões (Adultos)", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
    relatedIds: ["credit-08", "credit-12"],
  },
  {
    id: "housing-retirement-04",
    category: "housing-retirement",
    question: "O que é a reforma?",
    variations: [
      "o que significa reforma",
      "reforma e o que",
      "quando paramos de trabalhar o que acontece",
      "aposentacao e o que",
    ],
    keywords: ["reforma", "aposentacao", "trabalhar", "idade", "rendimento"],
    answer:
      "É a altura em que se deixa de trabalhar e se passa a viver da pensão e das poupanças. Convém prepará-la com muitos anos de antecedência.",
    link: { label: "Aula: Reforma, investimento e planeamento (Adultos)", to: "/percursos/adultos/reforma-investimento-e-planeamento" },
    relatedIds: ["housing-retirement-05", "housing-retirement-06"],
    popular: true,
  },
  {
    id: "housing-retirement-05",
    category: "housing-retirement",
    question: "Como funciona a reforma paga pelo Estado?",
    variations: [
      "a reforma estatal como funciona",
      "de onde vem a pensao de reforma",
      "o que e o sistema de reforma por distribuicao",
      "as contribuicoes de hoje pagam a reforma de quem",
    ],
    keywords: ["reforma", "pensao", "sistema", "contribuicoes", "estado"],
    answer:
      "Os descontos de quem trabalha hoje pagam as reformas de quem já parou. As tuas serão pagas por quem trabalhar nessa altura. O valor depende dos anos de descontos e do que ganhaste.",
    link: { label: "Aula: Reforma, investimento e planeamento (Adultos)", to: "/percursos/adultos/reforma-investimento-e-planeamento" },
    relatedIds: ["taxes-07", "housing-retirement-04"],
  },
  {
    id: "housing-retirement-06",
    category: "housing-retirement",
    question: "Quando devo começar a poupar para a reforma?",
    variations: [
      "a que idade comeco a poupar para a reforma",
      "e cedo demais para pensar na reforma",
      "comecar a poupar para reformar cedo",
      "quanto tempo preciso para a reforma",
    ],
    keywords: ["reforma", "comecar", "cedo", "compostos", "tempo"],
    answer:
      "Quanto mais cedo começares, menos precisas de guardar por mês, porque os juros compostos têm mais tempo para render. No simulador de juros compostos podes comparar começar aos 25 e aos 45 com o mesmo reforço mensal.",
    link: { label: "Simulador de juros compostos", to: "/ferramentas/juros-compostos" },
    relatedIds: ["housing-retirement-04", "interest-07"],
  },
  {
    id: "housing-retirement-07",
    category: "housing-retirement",
    question: "Como planeio o futuro financeiro?",
    variations: [
      "como fazer um plano financeiro",
      "planear o futuro do meu dinheiro como",
      "objetivos de longo prazo como definir",
      "plano financeiro passo a passo",
    ],
    keywords: ["plano", "futuro", "objetivos", "prazo", "financeiro"],
    answer:
      "Começa por objetivos concretos: o quê, quanto e quando. Depois arranja espaço no orçamento para eles e revê o plano de vez em quando.",
    link: { label: "Aula: Projeto final (12.º ano)", to: "/percursos/12-ano/projeto-final" },
    relatedIds: ["basics-13", "budget-06"],
  },
  {
    id: "housing-retirement-08",
    category: "housing-retirement",
    question: "Devo criar o fundo de emergência antes de investir?",
    variations: [
      "fundo de emergencia antes de investir",
      "investir sem poupanca de seguranca",
      "qual vem primeiro poupar ou investir",
      "reserva antes de aplicar dinheiro",
    ],
    keywords: ["fundo", "emergencia", "investir", "antes", "reserva"],
    answer:
      "Nas aulas, a ordem é esta: primeiro o fundo de emergência, com dinheiro fácil de levantar, e só depois investimentos a prazos mais longos. Assim, um imprevisto não te obriga a vender na pior altura.",
    link: { label: "Aula: Poupança e fundo de emergência (Adultos)", to: "/percursos/adultos/poupanca-e-fundo-de-emergencia" },
    relatedIds: ["budget-11", "investing-01"],
  },
  {
    id: "housing-retirement-09",
    category: "housing-retirement",
    question: "Como defino objetivos de longo prazo?",
    variations: [
      "objetivos a dez anos como planear",
      "metas de longo prazo exemplos",
      "longo prazo significa quanto tempo",
      "como planear para daqui a muitos anos",
    ],
    keywords: ["objetivos", "longo", "prazo", "anos", "planear"],
    answer:
      "Escreve quanto precisas, para quando e quanto vais pôr de lado por mês. A conta é a mesma de um objetivo curto, só que com mais anos.",
    link: { label: "Aula: Projeto final (12.º ano)", to: "/percursos/12-ano/projeto-final" },
    relatedIds: ["basics-13", "housing-retirement-07"],
  },
  {
    id: "housing-retirement-10",
    category: "housing-retirement",
    question: "O que é o planeamento financeiro ao longo da vida?",
    variations: [
      "planeamento financeiro ao longo da vida e o que",
      "as financas mudam com a idade",
      "prioridades de cada fase da vida",
      "financas nos diferentes ciclos de vida",
    ],
    keywords: ["planeamento", "vida", "fases", "prioridades", "mudanca"],
    answer:
      "É adaptar o orçamento e os objetivos a cada fase: os estudos, o primeiro emprego, a casa, a família, a reforma. A poupança é útil em todas.",
    link: { label: "Aula: Reforma, investimento e planeamento (Adultos)", to: "/percursos/adultos/reforma-investimento-e-planeamento" },
    relatedIds: ["housing-retirement-07", "housing-retirement-04"],
  },
  {
    id: "housing-retirement-11",
    category: "housing-retirement",
    question: "Quanto custa um crédito de casa ao todo?",
    variations: [
      "total pago num credito habitação",
      "quanto pago a mais no credito da casa",
      "juros de um credito de casa somam quanto",
      "custo total habitacao emprestimo",
    ],
    keywords: ["custo", "total", "credito", "casa", "juros"],
    answer:
      "Em prazos de várias décadas, os juros somados podem aproximar-se (ou ultrapassar) o valor emprestado. Ver este número costuma ser um choque útil: mostra porque é que a entrada, o prazo e a taxa importam tanto. O simulador de crédito deixa-te fazer esta conta.",
    link: { label: "Simulador de crédito", to: "/ferramentas/credito" },
    relatedIds: ["credit-11", "credit-08"],
  },
  {
    id: "housing-retirement-12",
    category: "housing-retirement",
    question: "Como me preparo para ficar sem rendimento?",
    variations: [
      "o que e o risco de vida e como me preparo",
      "e se ficar sem rendimento de repente",
      "como me preparo para imprevistos grandes",
      "o que fazer se perder o emprego",
      "proteger a familia de imprevistos",
    ],
    keywords: ["imprevisto", "rendimento", "perder", "preparar", "reserva"],
    answer:
      "Podes preparar-te com um fundo de emergência, com seguros quando fizerem sentido e com despesas fixas que consigas pagar se ganhares menos. A Segurança Social também pode ajudar, por exemplo com o subsídio de desemprego.",
    link: { label: "Aula: Poupança e fundo de emergência (Adultos)", to: "/percursos/adultos/poupanca-e-fundo-de-emergencia" },
    relatedIds: ["budget-11", "taxes-08"],
  },
];
