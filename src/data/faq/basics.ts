/**
 * FAQ — Conceitos básicos (Fase 11): dinheiro, moedas, poupança,
 * necessidades vs. desejos.
 */
import type { FaqEntry } from "../../types";

export const basicsFaq: FaqEntry[] = [
  {
    id: "basics-01",
    category: "basics",
    question: "O que é o dinheiro?",
    variations: [
      "o que e dinheiro",
      "para que serve o dinheiro",
      "qual e a funcao do dinheiro",
      "o que significa dinheiro",
      "dinheiro o que e",
    ],
    keywords: ["dinheiro", "troca", "pagamento", "valor", "comprar"],
    answer:
      "O dinheiro é o que usamos para trocar por coisas de que precisamos ou gostamos: comida, roupa, livros ou um bilhete de cinema. Serve também para guardar e planear o futuro. No 1.º Ciclo há um módulo inteiro sobre isto.",
    link: { label: "Módulo: O que é o dinheiro?", to: "/percursos/1-ciclo/o-que-e-o-dinheiro" },
    relatedIds: ["basics-09", "basics-05"],
    popular: true,
  },
  {
    id: "basics-02",
    category: "basics",
    question: "Quais são as moedas do euro?",
    variations: [
      "que moedas existem no euro",
      "moedas de euro lista",
      "quantas moedas tem o euro",
      "valores das moedas de euro",
    ],
    keywords: ["moedas", "euro", "centimos", "cent", "valores"],
    answer:
      "As moedas de euro são 1, 2, 5, 10, 20 e 50 cêntimos, mais 1 e 2 euros. Cem cêntimos juntinhos valem 1 euro. No módulo de moedas e notas do 1.º Ciclo podes praticar a juntar quantias com moedas de verdade (em desenho).",
    link: { label: "Módulo: Moedas e notas", to: "/percursos/1-ciclo/moedas-e-notas" },
    relatedIds: ["basics-03", "basics-04"],
  },
  {
    id: "basics-03",
    category: "basics",
    question: "Quais são as notas do euro?",
    variations: [
      "que notas existem no euro",
      "qual e a maior nota de euro",
      "notas de euro valores",
      "quantas notas tem o euro",
    ],
    keywords: ["notas", "euro", "papel", "valores", "5", "10", "20", "50"],
    answer:
      "As notas de euro mais comuns são de 5, 10, 20, 50 e 100 euros. Cada uma tem uma cor e um tamanho diferentes, para serem fáceis de distinguir. Podes treinar a reconhecê-las no módulo de moedas e notas.",
    link: { label: "Módulo: Moedas e notas", to: "/percursos/1-ciclo/moedas-e-notas" },
    relatedIds: ["basics-02"],
  },
  {
    id: "basics-04",
    category: "basics",
    question: "O que é o troco?",
    variations: [
      "o que significa troco",
      "como funciona o troco",
      "quando me dao troco",
      "troco e o que",
    ],
    keywords: ["troco", "pagar", "conta", "diferenca", "loja"],
    answer:
      "O troco é o dinheiro que recebes de volta quando pagas com mais do que a conta custa. Por exemplo: se pagares 5 € por algo de 3,50 €, recebes 1,50 € de troco. Saber contar o troco ajuda a perceber se está certo.",
    link: { label: "Módulo: Moedas e notas", to: "/percursos/1-ciclo/moedas-e-notas" },
    relatedIds: ["basics-02"],
  },
  {
    id: "basics-05",
    category: "basics",
    question: "O que é poupar?",
    variations: [
      "o que significa poupar",
      "o que e a poupanca",
      "para que serve poupar",
      "poupar e o que",
      "como funciona poupar",
    ],
    keywords: ["poupar", "poupanca", "guardar", "dinheiro", "futuro"],
    answer:
      "Poupar é guardar uma parte do dinheiro que recebes, em vez de o gastar tudo, para usar mais tarde. Pode ser para um objetivo próximo (um livro) ou para algo grande (as férias). O módulo Aprender a poupar explica isto passo a passo.",
    link: { label: "Módulo: Aprender a poupar", to: "/percursos/1-ciclo/aprender-a-poupar" },
    relatedIds: ["basics-06", "basics-13"],
    popular: true,
  },
  {
    id: "basics-06",
    category: "basics",
    question: "Porque é importante poupar?",
    variations: [
      "porque devo poupar",
      "para que e que poupa",
      "qual a importancia da poupanca",
      "vantagens de poupar",
    ],
    keywords: ["poupar", "importancia", "emergencia", "objetivo", "futuro"],
    answer:
      "Poupar dá-te liberdade de escolha: permite fazer face a imprevistos (uma reparação, por exemplo) e atingir objetivos que custam mais do que o que recebes num mês. Mesmo quantias pequenas, guardadas regularmente, crescem com o tempo.",
    link: { label: "Módulo: Aprender a poupar", to: "/percursos/1-ciclo/aprender-a-poupar" },
    relatedIds: ["budget-11", "interest-03"],
  },
  {
    id: "basics-07",
    category: "basics",
    question: "O que é um mealheiro?",
    variations: [
      "para que serve um mealheiro",
      "o que e mealheiro",
      "mealheiro como funciona",
      "cofre o que e",
    ],
    keywords: ["mealheiro", "guardar", "moedas", "cofre", "poupar"],
    answer:
      "Um mealheiro é um sítio onde guardas moedas para ir juntando dinheiro aos poucos. No módulo Aprender a poupar há um mealheiro interativo onde podes simular guardar dinheiro semana a semana até atingir um objetivo.",
    link: { label: "Módulo: Aprender a poupar", to: "/percursos/1-ciclo/aprender-a-poupar" },
    relatedIds: ["basics-05", "basics-12"],
  },
  {
    id: "basics-08",
    category: "basics",
    question: "O que é a mesada?",
    variations: [
      "o que e mesada",
      "quanto e a mesada",
      "para que serve a mesada",
      "dinheiro de mesada como organizar",
      "o que e a semanada",
    ],
    keywords: ["mesada", "semanada", "receber", "organizar", "guardar", "gastar"],
    answer:
      "A mesada (ou semanada) é o dinheiro que recebes em casa de forma regular, para gerires tu. O módulo O meu pequeno plano ensina a dividir a mesada em partes: guardar, gastar e até partilhar.",
    link: { label: "Módulo: O meu pequeno plano", to: "/percursos/1-ciclo/o-meu-pequeno-plano" },
    relatedIds: ["budget-08", "basics-05"],
  },
  {
    id: "basics-09",
    category: "basics",
    question: "Qual é a diferença entre necessidades e desejos?",
    variations: [
      "o que sao necessidades e desejos",
      "diferenca entre preciso e quero",
      "necessidade e o que",
      "desejo e o que",
      "o que preciso e o que quero",
    ],
    keywords: ["necessidade", "desejo", "preciso", "quero", "prioridade"],
    answer:
      "Necessidades são aquilo de que precisamos mesmo para viver, como comida, roupa e materiais da escola. Desejos são os extras que nos dão gosto, como um gelado ou um brinquedo. O módulo Preciso ou quero? desafia-te a classificar vários exemplos.",
    link: { label: "Módulo: Preciso ou quero?", to: "/percursos/1-ciclo/preciso-ou-quero" },
    relatedIds: ["basics-10", "basics-11"],
    popular: true,
  },
  {
    id: "basics-10",
    category: "basics",
    question: "Que exemplos são necessidades?",
    variations: [
      "o que e uma necessidade exemplos",
      "da me exemplos de necessidades",
      "quais sao as necessidades basicas",
      "exemplos de coisas de que preciso",
    ],
    keywords: ["necessidade", "exemplos", "comida", "saude", "casa"],
    answer:
      "São necessidades, por exemplo, a comida, a água, a roupa, os materiais escolares e as despesas da casa. São coisas de que precisamos para viver e estudar. No exercício do percurso podes treinar esta distinção com exemplos do dia a dia.",
    link: { label: "Módulo: Preciso ou quero?", to: "/percursos/1-ciclo/preciso-ou-quero" },
    relatedIds: ["basics-09", "basics-11"],
  },
  {
    id: "basics-11",
    category: "basics",
    question: "Que exemplos são desejos?",
    variations: [
      "o que e um desejo exemplos",
      "da me exemplos de desejos",
      "o que sao coisas que quero",
      "exemplos de gastos por gosto",
    ],
    keywords: ["desejo", "exemplos", "brinquedo", "gelado", "jogo"],
    answer:
      "Desejos são os extras de que gostamos mas de que não precisamos para viver: um gelado na praia, um videojogo novo ou um brinquedo. Não são proibidos — o segredo é equilibrá-los com as necessidades e com a poupança.",
    link: { label: "Módulo: Preciso ou quero?", to: "/percursos/1-ciclo/preciso-ou-quero" },
    relatedIds: ["basics-09", "basics-16"],
  },
  {
    id: "basics-12",
    category: "basics",
    question: "Como posso começar a poupar desde pequeno?",
    variations: [
      "como poupar sendo crianca",
      "comecar a poupar cedo como",
      "dicas para poupar no primeiro dinheiro",
      "como comecar a guardar dinheiro",
    ],
    keywords: ["poupar", "comecar", "pequeno", "habito", "semana"],
    answer:
      "Começa por guardar uma parte pequena e fixa do que recebes, por exemplo 1 € de cada 5 €. Usa um mealheiro ou um frasco e define um objetivo visível. O mealheiro interativo do percurso mostra-te a evoluir semana a semana.",
    link: { label: "Módulo: Aprender a poupar", to: "/percursos/1-ciclo/aprender-a-poupar" },
    relatedIds: ["basics-07", "basics-13"],
  },
  {
    id: "basics-13",
    category: "basics",
    question: "Como defino um objetivo de poupança?",
    variations: [
      "o que e um objetivo de poupanca",
      "como criar um objetivo para poupar",
      "definir meta de poupanca",
      "como decidir para que poupar",
    ],
    keywords: ["objetivo", "meta", "poupanca", "prazo", "valor"],
    answer:
      "Um objetivo de poupança diz quanto precisas (valor) e para quando (prazo). Por exemplo: 30 € para um livro daqui a 3 meses, o que dá 10 € por mês. O módulo Poupar com objetivos do 2.º Ciclo ensina a montar este plano.",
    link: { label: "Módulo: Poupar com objetivos", to: "/percursos/2-ciclo/poupar-com-objetivos" },
    relatedIds: ["basics-05", "budget-12"],
  },
  {
    id: "basics-14",
    category: "basics",
    question: "Porquê comparar preços antes de comprar?",
    variations: [
      "para que serve comparar precos",
      "vantagem de comparar precos",
      "porque devo ver varios sitios antes de comprar",
      "comparacao de precos e importante",
    ],
    keywords: ["comparar", "precos", "comprar", "poupar", "oferta"],
    answer:
      "O mesmo produto pode custar valores diferentes em sítios diferentes. Comparar preços antes de comprar poupa dinheiro para o mesmo valor exato. O módulo Comprar com cabeça ensina a comparar ofertas sem cair em tentações.",
    link: { label: "Módulo: Comprar com cabeça", to: "/percursos/2-ciclo/comprar-com-cabeca" },
    relatedIds: ["basics-15", "security-07"],
  },
  {
    id: "basics-15",
    category: "basics",
    question: "Porque é que os preços são diferentes de loja para loja?",
    variations: [
      "porque custam as coisas valores diferentes",
      "porque muda o preco do mesmo produto",
      "porque ha produtos mais baratos num sitio",
      "de que depende o preco das coisas",
    ],
    keywords: ["preco", "loja", "custo", "diferenca", "margem"],
    answer:
      "Cada loja tem custos próprios (transporte, espaço, pessoal) e escolhe a sua margem sobre o produto. Por isso o mesmo artigo pode custar mais num sítio do que noutro. É essa diferença que torna a comparação de preços uma boa prática.",
    link: { label: "Módulo: Comprar com cabeça", to: "/percursos/2-ciclo/comprar-com-cabeca" },
    relatedIds: ["basics-14", "interest-09"],
  },
  {
    id: "basics-16",
    category: "basics",
    question: "O que é gastar com responsabilidade?",
    variations: [
      "o que significa gastar com responsabilidade",
      "como gastar bem o dinheiro",
      "gastar de forma consciente e como",
      "o que e consumo responsavel",
    ],
    keywords: ["gastar", "responsabilidade", "consciente", "decisao", "equilibrio"],
    answer:
      "Gastar com responsabilidade é pensar antes de comprar: preciso mesmo? está dentro do meu orçamento? encontro melhor preço? Não é não gastar — é gastar de forma consciente, sem pôr em risco os teus objetivos.",
    link: { label: "Módulo: Gastar com responsabilidade", to: "/percursos/1-ciclo/gastar-com-responsabilidade" },
    relatedIds: ["basics-09", "basics-14"],
  },
];
