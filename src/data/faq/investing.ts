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
      "Investir é aplicar dinheiro com a esperança de o ver crescer — mas com a possibilidade real de o ver diminuir. Difere de poupar (guardar com valor estável) porque aceita risco em troca de potencial retorno. O simulador de Investimento demonstra esta relação.",
    link: { label: "Simulador de Investimento", to: "/ferramentas/investimento" },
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
      "Risco é a possibilidade de o resultado ser diferente do esperado — incluindo ganhar menos ou perder parte do dinheiro. Investimentos de risco maior podem dar retornos maiores, mas também perdas maiores. O módulo Risco, investimento e planeamento financeiro desenvolve o conceito.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
      "A regra prática é: para aceitar mais risco, o investidor exige potencial de retorno maior. Nada disto é garantia — risco alto também significa possibilidade real de perda. Desconfia de quem promete retorno alto sem risco: essa combinação não existe.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
      "Diversificar é espalhar o dinheiro por aplicações diferentes, para que uma má sorte numa não arrase tudo — o clássico não pôr todos os ovos no mesmo cesto. É uma das formas mais diretas de gerir risco, explicada no módulo de investimento do secundário.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
      "Comissões são custos cobrados por quem gere ou intermedia o investimento. Podem parecer pequenas, mas acumulam ao longo dos anos e comem parte do retorno. O simulador de Investimento inclui uma comissão ajustável para veres o efeito real.",
    link: { label: "Simulador de Investimento", to: "/ferramentas/investimento" },
    relatedIds: ["investing-01", "banking-09"],
  },
  {
    id: "investing-06",
    category: "investing",
    question: "De que servem os comissões no simulador de investimento?",
    variations: [
      "como ajustar comissao no simulador",
      "campo comissoes do simulador investimento",
      "para que serve a taxa de comissao",
      "comissao faz diferenca no resultado",
    ],
    keywords: ["simulador", "comissao", "campo", "ajustar", "efeito"],
    answer:
      "O campo de comissões existe para mostrares o efeito dos custos: usa a mesma taxa com e sem comissão e compara o total final. A diferença ao longo de décadas costuma surpreender — é a lição de que os custos importam.",
    link: { label: "Simulador de Investimento", to: "/ferramentas/investimento" },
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
      "Sim: o que importa a prazo é o retorno acima da inflação (retorno real). Um investimento que rende 2% com inflação de 3% perde poder de compra, apesar do número crescer. O simulador de Investimento permite comparar o retorno com a inflação.",
    link: { label: "Simulador de Investimento", to: "/ferramentas/investimento" },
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
      "Uma ação é uma pequena fatia de propriedade de uma empresa: quem a possui é sócio e participa nos resultados (para cima ou para baixo). O valor das ações sobe e desce conforme as expectativas sobre a empresa — por isso são consideradas de risco.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
      "O ContaComigo não dá conselhos de investimento — essa decisão depende da tua situação, objetivos e tolerância ao risco. O que a plataforma oferece são os conceitos: risco, retorno, diversificação, custos e prazo. Com essas ferramentas, a decisão informada é tua.",
    link: { label: "Simulador de Investimento", to: "/ferramentas/investimento" },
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
      "Muitas formas de investimento exigem maioridade ou acompanhamento de um adulto — as regras exatas mudam com o tempo e por produto. O que nunca é cedo demais é aprender os conceitos: o módulo Risco, investimento e planeamento prepara essa base.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
      "Lucro é quando o valor final fica acima do que aplicaste; prejuízo é o contrário. Nos investimentos com risco, ambos são possíveis — e por isso o prazo e a diversificação importam: dão tempo e espaço para amortecer oscilações.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
    relatedIds: ["investing-02", "investing-04"],
  },
  {
    id: "investing-13",
    category: "investing",
    question: "Por que promessas de ganhos fáceis são sinais de alerta?",
    variations: [
      "ganhar dinheiro rapido e possivel",
      "promessas de lucro garantido sao veridicas",
      "esquemas de enriquecimento funcionam",
      "retorno garantido existe",
    ],
    keywords: ["garantido", "facil", "esquema", "burla", "alerta"],
    answer:
      "Retorno alto sem risco não existe na economia real — promessas nesse sentido são o sinal mais comum de esquemas e burlas. Antes de acreditar, pergunta: quem paga este retorno e com quê? O módulo de risco e a categoria de segurança desenvolvem estes sinais.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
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
      "Horizonte temporal é o tempo durante o qual o dinheiro fica aplicado, antes de precisares dele. Horizontes longos toleram mais risco (há tempo para recuperar de quedas); horizontes curtos pedem mais segurança. É um dos primeiros critérios ensinados no planeamento.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
    relatedIds: ["investing-02", "housing-retirement-06"],
  },
];
