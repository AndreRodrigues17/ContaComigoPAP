/**
 * FAQ — Segurança financeira, burlas e dados (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const securityFaq: FaqEntry[] = [
  {
    id: "security-01",
    category: "security",
    question: "O que é phishing?",
    variations: [
      "o que e phishing",
      "emails falsos do banco como reconhecer",
      "mensagens que pedem dados do banco",
      "como sei se um email do banco e falso",
    ],
    keywords: ["phishing", "email", "falso", "dados", "banco"],
    answer:
      "Phishing é a burla em que alguém finge ser uma entidade de confiança (o banco, por exemplo) para te enganar e roubar dados ou dinheiro. Sinais típicos: pressa, ameaças, links estranhos e pedidos de códigos secretos. Bancos sérios nunca pedem o PIN ou códigos por mensagem.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-05", "security-08"],
    popular: true,
  },
  {
    id: "security-02",
    category: "security",
    question: "Como protejo o PIN do meu cartão?",
    variations: [
      "pin do cartao como proteger",
      "posso dizer o pin a alguém",
      "guardar o pin no telemovel e seguro",
      "o que fazer se souberem o meu pin",
    ],
    keywords: ["pin", "cartao", "codigo", "secreto", "proteger"],
    answer:
      "O PIN é secreto e pessoal: nunca o digas a ninguém, nem a quem se passa por funcionário do banco, e evita guardá-lo junto do cartão. Se suspeitares que alguém o descobriu, muda-o de imediato e comunica ao banco. No ContaComigo, nunca pedimos códigos — cuidado com quem o faça fingindo ser-nos.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-01", "banking-04"],
  },
  {
    id: "security-03",
    category: "security",
    question: "Que cuidados ter com palavras-passe?",
    variations: [
      "como fazer uma password segura",
      "palavra passe segura dicas",
      "usar a mesma password em tudo e mau",
      "passwords seguras como criar",
    ],
    keywords: ["password", "palavra", "passe", "segura", "contas"],
    answer:
      "Uma palavra-passe forte é longa, única por serviço e não óbvia (nada de datas de nascimento). Repetir a mesma password em vários serviços é o erro mais comum: se um for comprometido, todos ficam expostos. Gestores de palavras-passe ajudam a ter versões únicas sem as decorar todas.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-01", "security-05"],
  },
  {
    id: "security-04",
    category: "security",
    question: "Como reconheço esquemas de dinheiro fácil?",
    variations: [
      "esquemas piramidais como reconhecer",
      "ganhe dinheiro facil e burla",
      "sinais de um esquema financeiro falso",
      "ofertas de investimento milagroso como identificar",
    ],
    keywords: ["esquema", "facil", "piramidal", "sinais", "burla"],
    answer:
      "Sinais clássicos: retorno garantido e alto, pressa (oportunidade única), recrutamento de amigos para entrar e dificuldade em explicar de onde vem o lucro. Se a resposta for vaga, desconfia sempre. O percurso secundário dedica exercícios a estes sinais.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
    relatedIds: ["investing-13", "security-01"],
    popular: true,
  },
  {
    id: "security-05",
    category: "security",
    question: "Posso partilhar os meus dados bancários?",
    variations: [
      "quem pode saber o meu iban",
      "dar dados da conta e perigoso",
      "que dados posso partilhar e quais nao",
      "pediram me os dados do banco devo dar",
    ],
    keywords: ["dados", "bancarios", "partilhar", "iban", "secreto"],
    answer:
      "Regra prática: o IBAN serve para receberes pagamentos e pode ser partilhado para esse fim; códigos secretos (PIN, passwords, códigos de confirmação) nunca se partilham com ninguém. Se pedirem códigos alegando ser o banco, é burla — desliga e liga tu para o número oficial.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-01", "banking-07"],
  },
  {
    id: "security-06",
    category: "security",
    question: "Que cuidados ter ao comprar online?",
    variations: [
      "compras na internet seguras como",
      "comprar online com cartao e seguro",
      "sites de compras confiaveis como saber",
      "cuidados em compras online",
    ],
    keywords: ["online", "comprar", "internet", "seguranca", "site"],
    answer:
      "Confirma que o site é confiável (endereço correto, contactos reais, opiniões), prefere métodos de pagamento com proteção e desconfia de preços demasiado bons. Guarda as confirmações de compra. O módulo Comprar com cabeça treina o cepticismo saudável antes de pagar.",
    link: { label: "Módulo: Comprar com cabeça", to: "/percursos/2-ciclo/comprar-com-cabeca" },
    relatedIds: ["basics-14", "security-01"],
  },
  {
    id: "security-07",
    category: "security",
    question: "O que são burlas por SMS ou chamada?",
    variations: [
      "sms do banco e falso como saber",
      "ligaram me a dizer que era o banco",
      "smishing e o que",
      "chamada a pedir confirmacao de dados",
    ],
    keywords: ["sms", "chamada", "burla", "banco", "codigo"],
    answer:
      "Burlas por SMS ou chamada imitam o banco ou serviços conhecidos para te fazerem confirmar códigos ou autorizar pagamentos. Regra de ouro: nunca confirms nada por contacto recebido — desliga e liga tu para o número oficial que encontras no cartão ou no site oficial.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-01", "security-05"],
  },
  {
    id: "security-08",
    category: "security",
    question: "O que fazer se fui burlado?",
    variations: [
      "fui burlado o que faco agora",
      "roubaram me dados o que fazer",
      "paguei um burlao e agora",
      "denunciar uma burla como",
    ],
    keywords: ["burla", "victima", "fazer", "banco", "denuncia"],
    answer:
      "Age rápido: comunica logo ao banco (para tentar travar pagamentos), muda as palavras-passe afetadas e guarda todas as provas (mensagens, comprovativos). O percurso adulto recomenda ainda apresentar participação às autoridades competentes. Agir depressa faz diferença no resultado.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-01", "security-05"],
  },
  {
    id: "security-09",
    category: "security",
    question: "Como protejo o meu dinheiro no telemóvel?",
    variations: [
      "telemovel e pagamentos seguros",
      "mbway e seguro de usar",
      "apps de banco seguranca dicas",
      "celular roubado com apps de banco",
    ],
    keywords: ["telemovel", "apps", "pagamentos", "bloqueio", "seguranca"],
    answer:
      "Mantém o ecrã bloqueado com código, usa o bloqueio das próprias apps de banco e ativa notificações de movimento para saberes de cada despesa. Se o telemóvel desaparecer, bloqueia de imediato os acessos junto do operador e do banco.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-02", "security-05"],
  },
  {
    id: "security-10",
    category: "security",
    question: "Como verifico se uma informação financeira é verdadeira?",
    variations: [
      "noticias financeiras falsas como verificar",
      "conselhos da internet sao confiaveis",
      "influencers de dinheiro e confiavel",
      "fontes de informacao financeira fiaveis",
    ],
    keywords: ["verificar", "informacao", "fontes", "confiavel", "financas"],
    answer:
      "Procura a fonte original: quem diz, com que interesse e com que provas. Desconfia de quem lucra com a tua decisão (por exemplo, quem vende um curso e promete retornos). Cruzar com fontes oficiais e independentes é o hábito ensinado no percurso secundário.",
    link: { label: "Módulo: Risco, investimento e planeamento financeiro", to: "/percursos/secundario/risco-investimento-e-planeamento-financeiro" },
    relatedIds: ["security-04", "investing-13"],
  },
  {
    id: "security-11",
    category: "security",
    question: "Os meus dados no ContaComigo estão seguros?",
    variations: [
      "contacomigo guarda os meus dados",
      "privacidade no contacomigo como funciona",
      "os meus dados sao enviados para a internet",
      "onde ficam guardados os meus dados",
    ],
    keywords: ["dados", "contacomigo", "privacidade", "local", "guardados"],
    answer:
      "Tudo o que guardas no ContaComigo fica apenas no teu navegador, no teu dispositivo — não há servidores nem contas. Podes exportar os dados para uma cópia ou apagá-los a qualquer momento na página da Conta.",
    link: { label: "Página da Conta", to: "/conta" },
    relatedIds: ["platform-13", "platform-15"],
  },
  {
    id: "security-12",
    category: "security",
    question: "O que é a fraude do falso emprego?",
    variations: [
      "burla do emprego falso como funciona",
      "oferta de trabalho que pede dinheiro",
      "pagar para trabalhar e burla",
      "vagas falsas que pedem dados bancarios",
    ],
    keywords: ["emprego", "falso", "vaga", "burla", "pagar"],
    answer:
      "Na fraude do falso emprego, prometem uma vaga e pedem dinheiro (taxas de formação) ou dados bancários adiantados. Empregadores legítimos não te pedem dinheiro para te contratar. Se pedirem pagamento ou códigos antes de qualquer contrato, é burla.",
    link: { label: "Percurso Adultos", to: "/percursos/adultos" },
    relatedIds: ["security-01", "security-05"],
  },
];
