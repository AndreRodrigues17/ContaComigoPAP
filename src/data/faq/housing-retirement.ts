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
      "Não há resposta única — depende de rendimento, estabilidade, planos e custos de cada opção, e por isso o ContaComigo não decide por ti. O que o percurso faz é pôr-te a comparar os dois cenários com números: renda contínua versus entrada, crédito e despesas fixas de casa.",
    link: { label: "Módulo: Habitação e grandes decisões", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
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
      "Além da renda ou da prestação, uma casa traz despesas de eletricidade, água, gás, condomínio, seguros, impostos e manutenção. Somadas, estas despesas pesam no orçamento — o módulo de habitação faz esta conta completa para abrir os olhos.",
    link: { label: "Módulo: Habitação e grandes decisões", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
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
      "O percurso ensina a olhar para três coisas: a taxa de esforço (a prestação não pode esmagar o orçamento), o prazo total (prazos longos pagam muito mais juros) e a estabilidade do rendimento. São critérios de avaliação — a decisão final é sempre tua.",
    link: { label: "Módulo: Habitação e grandes decisões", to: "/percursos/adultos/habitacao-e-grandes-decisoes" },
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
      "A reforma é a fase em que se deixa de trabalhar (por idade ou escolha) e o rendimento passa a vir de poupanças, de contribuições feitas ao longo da vida ou de ambos. Planeá-la com anos de antecedência é o tema do módulo Reforma, investimento e planeamento.",
    link: { label: "Módulo: Reforma, investimento e planeamento", to: "/percursos/adultos/reforma-investimento-e-planeamento" },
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
      "Num sistema de repartição, as contribuições de quem trabalha hoje pagam as reformas de quem já saiu — e as tuas serão pagas por quem vier depois. O valor depende dos anos e do rendimento contribuído. O módulo do percurso Adultos explica esta engrenagem.",
    link: { label: "Módulo: Reforma, investimento e planeamento", to: "/percursos/adultos/reforma-investimento-e-planeamento" },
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
      "Quanto mais cedo, menos esforço mensal: é o efeito dos juros compostos — décadas de tempo multiplicam o efeito de aportes pequenos. O simulador de Juros Compostos deixa-te comparar começar aos 25 ou aos 45 com os mesmos aportes.",
    link: { label: "Simulador de Juros Compostos", to: "/ferramentas/juros-compostos" },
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
      "Um plano financeiro parte de objetivos concretos (quê, quanto, quando), depois organiza o orçamento para os alimentar, e revê-se de tempos a tempos. O módulo Planear o futuro financeiro do 3.º Ciclo conduz este exercício do início ao fim.",
    link: { label: "Módulo: Planear o futuro financeiro", to: "/percursos/3-ciclo/planear-o-futuro-financeiro" },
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
      "A lógica ensinada no percurso é: primeiro a reserva para imprevistos (dinheiro disponível), depois aplicar o que sobrar a prazos mais longos. Assim, um imprevisto não te obriga a retirar investimentos na altura errada. O módulo Poupança e fundo de emergência explica esta ordem.",
    link: { label: "Módulo: Poupança e fundo de emergência", to: "/percursos/adultos/poupanca-e-fundo-de-emergencia" },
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
      "Objetivos de longo prazo (uma casa, a educação, a reforma) funcionam melhor com três ingredientes claros: valor alvo, prazo e plano de aportes regulares. O módulo Poupar com objetivos mostra esta estrutura com prazos mais curtos — o raciocínio é o mesmo para prazos longos.",
    link: { label: "Módulo: Poupar com objetivos", to: "/percursos/2-ciclo/poupar-com-objetivos" },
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
      "Cada fase de vida tem prioridades diferentes: estudar, primeiro emprego, casa, família, reforma. O planeamento é adaptar o orçamento e os objetivos a cada fase — sem esquecer a poupança, que serve a todas. O módulo Reforma, investimento e planeamento trata do fim desta linha do tempo.",
    link: { label: "Módulo: Reforma, investimento e planeamento", to: "/percursos/adultos/reforma-investimento-e-planeamento" },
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
      "Em prazos de várias décadas, os juros somados podem aproximar-se (ou ultrapassar) o valor emprestado. Ver este número costuma ser um choque útil: mostra porque é que a entrada, o prazo e a taxa importam tanto. O simulador de Crédito deixa-te fazer esta conta.",
    link: { label: "Simulador de Crédito", to: "/ferramentas/credito" },
    relatedIds: ["credit-11", "credit-08"],
  },
  {
    id: "housing-retirement-12",
    category: "housing-retirement",
    question: "O que é o risco de vida e como me preparo?",
    variations: [
      "e se ficar sem rendimento de repente",
      "como me preparo para imprevistos grandes",
      "o que fazer se perder o emprego",
      "proteger a familia de imprevistos",
    ],
    keywords: ["imprevisto", "rendimento", "perder", "preparar", "reserva"],
    answer:
      "A preparação ensinada no percurso passa por três camadas: fundo de emergência acessível, proteções como a Segurança Social e seguros quando fazem sentido, e despesas fixas sob controlo. Assim o orçamento aguenta um período difícil sem recorrer a crédito de emergência.",
    link: { label: "Módulo: Poupança e fundo de emergência", to: "/percursos/adultos/poupanca-e-fundo-de-emergencia" },
    relatedIds: ["budget-11", "taxes-08"],
  },
];
