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
    link: { label: "Aula: Phishing e burlas (7.º ano)", to: "/percursos/7-ano/phishing-e-burlas" },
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
      "Não digas o PIN a ninguém, nem a quem diz que é do banco, e não o guardes junto do cartão. Se achas que alguém o descobriu, muda-o logo e avisa o banco. O ContaComigo nunca pede códigos: se alguém te pedir um em nosso nome, é burla.",
    link: { label: "Aula: O PIN é segredo (6.º ano)", to: "/percursos/6-ano/o-pin-e-segredo" },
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
      "Usa palavras-passe longas, difíceis de adivinhar e diferentes em cada serviço. Se usares a mesma em tudo e alguém a descobrir, fica com acesso a tudo. Um gestor de palavras-passe ajuda-te a não ter de as decorar.",
    link: { label: "Aula: Os meus dados (7.º ano)", to: "/percursos/7-ano/os-meus-dados" },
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
      "Desconfia de ganhos altos e garantidos, de pressa para decidires, de pedidos para trazeres amigos e de quem não sabe explicar de onde vem o lucro.",
    link: { label: "Aula: Investimentos-milagre (9.º ano)", to: "/percursos/9-ano/investimentos-milagre" },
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
      "O IBAN pode ser partilhado com quem te vai pagar. O PIN, as palavras-passe e os códigos de confirmação nunca se dão a ninguém. Se alguém os pedir em nome do banco, é burla: desliga e liga tu para o número oficial.",
    link: { label: "Aula: O PIN é segredo (6.º ano)", to: "/percursos/6-ano/o-pin-e-segredo" },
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
      "Confirma o endereço do site, vê se tem contactos reais e lê opiniões. Desconfia de preços demasiado baixos, usa um meio de pagamento com proteção e guarda as confirmações.",
    link: { label: "Aula: Comprar online (6.º ano)", to: "/percursos/6-ano/comprar-online" },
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
      "Burlas por SMS ou chamada imitam o banco ou serviços conhecidos para te fazerem confirmar códigos ou autorizar pagamentos. Regra de ouro: não confirmes nada a quem te contactou. Desliga e liga tu para o número oficial que encontras no cartão ou no site oficial.",
    link: { label: "Aula: Roubo de identidade (10.º ano)", to: "/percursos/10-ano/roubo-de-identidade" },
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
      "Avisa já o banco, para tentar travar os pagamentos. Muda as palavras-passe, guarda as mensagens e os comprovativos, e faz queixa à polícia.",
    link: { label: "Aula: Phishing e burlas (7.º ano)", to: "/percursos/7-ano/phishing-e-burlas" },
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
    link: { label: "Aula: O PIN é segredo (6.º ano)", to: "/percursos/6-ano/o-pin-e-segredo" },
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
      "Procura a fonte original e vê quem o diz e o que ganha com isso. Desconfia de quem lucra com a tua decisão, como quem vende um curso e promete ganhos. Confirma em fontes oficiais.",
    link: { label: "Aula: Investimentos-milagre (9.º ano)", to: "/percursos/9-ano/investimentos-milagre" },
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
      "Sem conta, tudo fica só no teu navegador. Com conta, o servidor guarda o teu nome, o nome de utilizador, o percurso, as aulas, as respostas, as medalhas, os simuladores que abriste e os dias em que usaste o site. A palavra-passe é guardada de forma que ninguém a consegue ler. Não pedimos email.",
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
    link: { label: "Aula: O primeiro trabalho (9.º ano)", to: "/percursos/9-ano/o-primeiro-trabalho" },
    relatedIds: ["security-01", "security-05"],
  },
];
