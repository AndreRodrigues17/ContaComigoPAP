/**
 * FAQ — Investimento, risco e retorno (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const investingFaq: FaqEntry[] = [
  {
    id: "investing-01",
    category: "investing",
    question: "O que é investir?",
    variations: [
      "o que e investir",
      "investimento e o que",
      "investir significa o que",
      "qual a diferenca entre poupar e investir",
    ],
    keywords: ["investir", "investimento", "aplicar", "retorno", "poupar"],
    answer:
      "É aplicar dinheiro com a esperança de o ver crescer, mas sabendo que também pode diminuir. Quando poupas, o valor mantém-se estável. Quando investes, aceitas risco para poderes ganhar mais. O simulador de investimento mostra o efeito do tempo e das comissões.",
    link: { label: "Simulador de investimento", to: "/ferramentas/investimento" },
    relatedIds: ["investing-02", "investing-03"],
    popular: true,
  },
  {
    id: "investing-02",
    category: "investing",
    question: "O que é o risco num investimento?",
    variations: [
      "o que e risco de investimento",
      "risco significa o que ao investir",
      "posso perder dinheiro a investir",
      "o que faz um investimento ser arriscado",
    ],
    keywords: ["risco", "perder", "volatilidade", "investimento", "incerteza"],
    answer:
      "É a possibilidade de o resultado ser diferente do que esperavas, incluindo ganhares menos ou perderes dinheiro. Quando o risco é maior, o ganho pode ser maior, e a perda também.",
    link: { label: "Aula: Risco, rendibilidade e liquidez (9.º ano)", to: "/percursos/9-ano/risco-rendibilidade-e-liquidez" },
    relatedIds: ["investing-03", "investing-05"],
    popular: true,
  },
  {
    id: "investing-03",
    category: "investing",
    question: "Qual é a relação entre risco e retorno?",
    variations: [
      "risco e retorno como se relacionam",
      "maior risco maior ganho",
      "porque investimentos arriscados rendem mais",
      "retorno esperado e o que",
    ],
    keywords: ["risco", "retorno", "relacao", "ganho", "perda"],
    answer:
      "Em geral, quem aceita mais risco espera ganhar mais. Mas não há garantias: com risco alto, também podes perder muito. Desconfia de quem promete retorno alto sem risco: essa combinação não existe.",
    link: { label: "Aula: Risco, rendibilidade e liquidez (9.º ano)", to: "/percursos/9-ano/risco-rendibilidade-e-liquidez" },
    relatedIds: ["investing-02", "security-04"],
  },
  {
    id: "investing-04",
    category: "investing",
    question: "O que é diversificar?",
    variations: [
      "o que e diversificacao",
      "diversificar investimentos como funciona",
      "nao por todos os ovos no mesmo cesto",
      "porque espalhar o dinheiro reduz risco",
    ],
    keywords: ["diversificar", "espalhar", "cesto", "risco", "carteira"],
    answer:
      "É espalhar o dinheiro por aplicações diferentes, para que um mau resultado numa delas não estrague tudo. É a velha ideia de não pôr os ovos todos no mesmo cesto.",
    link: { label: "Aula: Diversificar (9.º ano)", to: "/percursos/9-ano/diversificar" },
    relatedIds: ["investing-02", "investing-09"],
  },
  {
    id: "investing-05",
    category: "investing",
    question: "O que são comissões num investimento?",
    variations: [
      "o que sao comissoes de investimento",
      "custos de investir o que sao",
      "porque descontam comissoes",
      "comissoes comem os ganhos",
    ],
    keywords: ["comissoes", "custos", "taxas", "ganhos", "descontos"],
    answer:
      "Comissões são custos cobrados por quem gere ou intermedia o investimento. Podem parecer pequenas, mas acumulam ao longo dos anos e comem parte do retorno. O simulador de investimento inclui uma comissão ajustável para veres o efeito real.",
    link: { label: "Simulador de investimento", to: "/ferramentas/investimento" },
    relatedIds: ["investing-01", "banking-09"],
  },
  {
    id: "investing-06",
    category: "investing",
    question: "Para que serve o campo das comissões no simulador de investimento?",
    variations: [
      "como ajustar comissao no simulador",
      "campo comissoes do simulador investimento",
      "para que serve a taxa de comissao",
      "comissao faz diferenca no resultado",
    ],
    keywords: ["simulador", "comissao", "campo", "ajustar", "efeito"],
    answer:
      "Serve para veres o efeito dos custos. Usa a mesma taxa com e sem comissão e compara o total final.",
    link: { label: "Simulador de investimento", to: "/ferramentas/investimento" },
    relatedIds: ["investing-05", "investing-01"],
  },
  {
    id: "investing-07",
    category: "investing",
    question: "A inflação afeta os investimentos?",
    variations: [
      "inflacao e investimento como se relacionam",
      "investir protege da inflacao",
      "o retorno real significa o que",
      "ganho nominal menos inflacao",
    ],
    keywords: ["inflacao", "investimento", "retorno", "real", "protecao"],
    answer:
      "Sim: o que importa a prazo é o retorno acima da inflação (retorno real). Um investimento que rende 2% com inflação de 3% perde poder de compra, apesar do número crescer. O simulador de investimento permite comparar o retorno com a inflação.",
    link: { label: "Simulador de investimento", to: "/ferramentas/investimento" },
    relatedIds: ["interest-10", "interest-09"],
  },
  {
    id: "investing-08",
    category: "investing",
    question: "O que são ações?",
    variations: [
      "o que e uma acao",
      "acoes como funcionam",
      "comprar acoes significa o que",
      "ser socio de uma empresa e o que",
    ],
    keywords: ["acoes", "empresa", "socio", "mercado", "valor"],
    answer:
      "Uma ação é uma pequena fatia de propriedade de uma empresa: quem a possui é sócio e participa nos resultados (para cima ou para baixo). O valor das ações sobe e desce conforme o que se espera da empresa. Por isso são um investimento de risco.",
    link: { label: "Aula: A bolsa (9.º ano)", to: "/percursos/9-ano/a-bolsa" },
    relatedIds: ["investing-02", "investing-09"],
  },
  {
    id: "investing-09",
    category: "investing",
    question: "O que é uma carteira de investimentos?",
    variations: [
      "o que e carteira de investimento",
      "carteira significa o que",
      "conjunto de investimentos e o que",
      "montar carteira como funciona",
    ],
    keywords: ["carteira", "conjunto", "diversificacao", "investimentos"],
    answer:
      "Carteira é o conjunto de tudo o que uma pessoa tem investido: ações, depósitos, fundos e outras aplicações. Uma carteira equilibrada combina riscos diferentes, para que nenhuma parte isolada decida o resultado total.",
    link: { label: "Aula: Diversificar (9.º ano)", to: "/percursos/9-ano/diversificar" },
    relatedIds: ["investing-04", "investing-01"],
  },
  {
    id: "investing-10",
    category: "investing",
    question: "Devo investir o meu dinheiro?",
    variations: [
      "investir e boa ideia para mim",
      "devo começar a investir agora",
      "e seguro investir o meu dinheiro",
      "vale a pena investir ou so poupar",
    ],
    keywords: ["devo", "investir", "conselho", "decisao", "comecar", "seguro"],
    answer:
      "O ContaComigo não dá conselhos de investimento. A decisão depende da tua situação, dos teus objetivos e do risco que aceitas. Aqui podes aprender o que são o risco, os custos e a diversificação, e decidir com mais informação.",
    link: { label: "Simulador de investimento", to: "/ferramentas/investimento" },
    relatedIds: ["investing-02", "investing-01"],
  },
  {
    id: "investing-11",
    category: "investing",
    question: "A que idade se pode começar a investir?",
    variations: [
      "posso investir sendo menor de idade",
      "investir antes dos 18 e possivel",
      "a que idade comeco a investir",
      "menores podem ter investimentos",
    ],
    keywords: ["idade", "comecar", "menor", "investir", "adulto"],
    answer:
      "Muitos investimentos só se podem fazer a partir dos 18 anos ou com um adulto, e as regras mudam com o produto. Mas podes aprender já como funcionam.",
    link: { label: "Aula: A bolsa (9.º ano)", to: "/percursos/9-ano/a-bolsa" },
    relatedIds: ["investing-01", "housing-retirement-06"],
  },
  {
    id: "investing-12",
    category: "investing",
    question: "O que é lucro e prejuízo num investimento?",
    variations: [
      "lucro e prejuizo como funcionam",
      "ganhar ou perder dinheiro a investir",
      "prejuizo significa o que",
      "quando o investimento da lucro",
    ],
    keywords: ["lucro", "prejuizo", "ganhar", "perder", "resultado"],
    answer:
      "Lucro é quando o valor final fica acima do que aplicaste; prejuízo é o contrário. Nos investimentos com risco, os dois são possíveis. Ter tempo e diversificar ajuda a aguentar as descidas.",
    link: { label: "Aula: Risco, rendibilidade e liquidez (9.º ano)", to: "/percursos/9-ano/risco-rendibilidade-e-liquidez" },
    relatedIds: ["investing-02", "investing-04"],
  },
  {
    id: "investing-13",
    category: "investing",
    question: "Porque é que devo desconfiar de promessas de ganho fácil?",
    variations: [
      "ganhar dinheiro rapido e possivel",
      "promessas de lucro garantido sao veridicas",
      "esquemas de enriquecimento funcionam",
      "retorno garantido existe",
    ],
    keywords: ["garantido", "facil", "esquema", "burla", "alerta"],
    answer:
      "Porque um ganho alto sem risco não existe, e é isso que muitas burlas prometem. Antes de acreditares, pergunta de onde vem o dinheiro e quem o paga.",
    link: { label: "Aula: Investimentos-milagre (9.º ano)", to: "/percursos/9-ano/investimentos-milagre" },
    relatedIds: ["security-04", "investing-03"],
  },
  {
    id: "investing-14",
    category: "investing",
    question: "O que é o horizonte temporal de um investimento?",
    variations: [
      "horizonte temporal significa o que",
      "prazo de investimento e o que",
      "quanto tempo deixar o dinheiro aplicado",
      "curto prazo ou longo prazo ao investir",
    ],
    keywords: ["horizonte", "temporal", "prazo", "anos", "aplicar"],
    answer:
      "É o tempo que o dinheiro fica aplicado antes de precisares dele. Com muitos anos pela frente, podes ter tempo para recuperar de uma queda. Com pouco tempo, convém mais segurança.",
    link: { label: "Aula: Risco, rendibilidade e liquidez (9.º ano)", to: "/percursos/9-ano/risco-rendibilidade-e-liquidez" },
    relatedIds: ["investing-02", "housing-retirement-06"],
  },
];
