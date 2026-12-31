/**
 * FAQ — Usar a plataforma ContaComigo (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const platformFaq: FaqEntry[] = [
  {
    id: "platform-01",
    category: "platform",
    question: "O que posso encontrar no ContaComigo?",
    variations: [
      "o que ha no contacomigo",
      "o que tem a plataforma",
      "conteudos do contacomigo",
      "o que posso fazer aqui",
    ],
    keywords: ["contacomigo", "plataforma", "conteudos", "encontrar"],
    answer:
      "Há percursos com aulas para cada ano, do 3.º ao 12.º, e para adultos, sete simuladores e conquistas. Em O meu progresso vês o que já fizeste. Começa pela página Percursos.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-03", "platform-06"],
    popular: true,
  },
  {
    id: "platform-02",
    category: "platform",
    question: "Como começo a usar a plataforma?",
    variations: [
      "por onde comeco no contacomigo",
      "primeiros passos na plataforma",
      "como comecar a aprender aqui",
      "o que fazer primeiro no contacomigo",
    ],
    keywords: ["comecar", "primeiros", "passos", "percurso", "plataforma"],
    answer:
      "Vai a Percursos, escolhe o teu ano ou o percurso Adultos e abre a primeira aula. Não precisas de criar conta: sem ela, o progresso fica guardado no teu navegador.",
    link: { label: "Escolher um percurso", to: "/percursos" },
    relatedIds: ["platform-03", "platform-08"],
    popular: true,
  },
  {
    id: "platform-03",
    category: "platform",
    question: "O que são os percursos?",
    variations: [
      "o que e um percurso",
      "percursos e o que",
      "como funcionam os percursos de aprendizagem",
      "o que inclui cada percurso",
    ],
    keywords: ["percursos", "modulos", "aprender", "etapas", "trilha"],
    answer:
      "Há um percurso para cada ano, do 3.º ao 12.º, e um para adultos. Cada aula tem uma explicação, exemplos, atividades e perguntas. Podes seguir o teu ano ou espreitar outros.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-04", "platform-07"],
  },
  {
    id: "platform-04",
    category: "platform",
    question: "Quantos percursos existem?",
    variations: [
      "quantos percursos ha",
      "numero de percursos disponiveis",
      "quais sao os percursos do contacomigo",
      "lista de percursos",
    ],
    keywords: ["quantos", "percursos", "cinco", "etapas", "lista"],
    answer:
      "São 11 percursos: um para cada ano, do 3.º ao 12.º, e um para adultos. Cada ano tem 16 aulas. Adultos vai ter 138 aulas, em cinco níveis, e está a ser escrito aos poucos: as aulas que ainda não estão prontas aparecem com \"Em breve\".",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-03", "platform-05"],
  },
  {
    id: "platform-05",
    category: "platform",
    question: "Para que idade é cada percurso?",
    variations: [
      "qual percurso e para a minha idade",
      "percursos por anos escolares",
      "que percurso devo fazer adulto",
      "idade certa para cada percurso",
    ],
    keywords: ["idade", "percurso", "ciclo", "escolar", "adulto"],
    answer:
      "Os percursos da escola seguem os anos, do 3.º ao 12.º. O percurso Adultos começa do zero e tem cinco níveis: Inicial, Básico, Intermédio, Avançado e Especialista. Fala de orçamento, bancos, contratos de trabalho, impostos, crédito, casa, seguros, investimentos e reforma, entre outros temas. Está a ser escrito aos poucos, e as aulas por escrever aparecem com \"Em breve\". Podes fazer qualquer um.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-03", "platform-04"],
  },
  {
    id: "platform-06",
    category: "platform",
    question: "Posso repetir aulas ou exercícios?",
    variations: [
      "posso repetir um modulo",
      "refazer exercicios e possivel",
      "repetir quiz quantas vezes quiser",
      "voltar a um modulo ja feito",
    ],
    keywords: ["repetir", "refazer", "modulo", "quiz", "vezes"],
    answer:
      "Sim, quantas vezes quiseres. O que já concluíste continua concluído.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-07", "platform-09"],
  },
  {
    id: "platform-07",
    category: "platform",
    question: "O que são os simuladores?",
    variations: [
      "o que sao os simuladores",
      "ferramentas e o que",
      "como funcionam os simuladores financeiros",
      "o que posso calcular nos simuladores",
    ],
    keywords: ["simuladores", "ferramentas", "calcular", "interativo"],
    answer:
      "São calculadoras onde mudas os valores e vês logo o resultado. Há simuladores de poupança, juros simples, juros compostos, inflação, orçamento, crédito e investimento.",
    link: { label: "Ver ferramentas", to: "/ferramentas" },
    relatedIds: ["platform-08", "platform-09"],
  },
  {
    id: "platform-08",
    category: "platform",
    question: "Quantos simuladores existem?",
    variations: [
      "quantos simuladores ha",
      "quantas ferramentas tem o contacomigo",
      "lista de simuladores",
      "numero de ferramentas",
    ],
    keywords: ["quantos", "simuladores", "sete", "ferramentas", "lista"],
    answer:
      "São sete: poupança, juros simples, juros compostos, inflação, orçamento, crédito e investimento. Estão todos na página Ferramentas.",
    link: { label: "Ver ferramentas", to: "/ferramentas" },
    relatedIds: ["platform-07", "platform-10"],
  },
  {
    id: "platform-09",
    category: "platform",
    question: "Como uso o simulador de poupança?",
    variations: [
      "simulador de poupanca como funciona",
      "como calcular quando preciso poupar",
      "simulador poupança objetivo como usar",
      "calcular valor mensal para objetivo",
    ],
    keywords: ["simulador", "poupanca", "objetivo", "mensal", "usar"],
    answer:
      "Escreve o valor do objetivo e o prazo, e o simulador diz-te quanto tens de poupar por mês. Também podes escrever quanto poupas por mês e ver quanto tempo demoras.",
    link: { label: "Abrir Poupança", to: "/ferramentas/poupanca" },
    relatedIds: ["platform-07", "basics-13"],
  },
  {
    id: "platform-10",
    category: "platform",
    question: "Como funciona o progresso na plataforma?",
    variations: [
      "como e guardado o meu progresso",
      "progresso significa o que aqui",
      "como sei o que ja completei",
      "o progresso desaparece se fechar",
    ],
    keywords: ["progresso", "guardado", "modulo", "completo", "navegador"],
    answer:
      "Sem conta, fica guardado só no teu navegador: se limpares os dados do navegador, perdes o progresso. Com conta, as aulas, as medalhas e os simuladores ficam lá, e continuas onde ficaste em qualquer computador.",
    link: { label: "Ver a minha conta", to: "/conta" },
    relatedIds: ["platform-13", "platform-16"],
  },
  {
    id: "platform-11",
    category: "platform",
    question: "O que são as conquistas e medalhas?",
    variations: [
      "o que sao as medalhas",
      "conquistas e o que",
      "como funcionam as medalhas",
      "o que significa desbloquear conquistas",
    ],
    keywords: ["conquistas", "medalhas", "desbloquear", "marcos", "objetivos"],
    answer:
      "São medalhas que marcam o que já fizeste, como concluir a primeira aula, estudar 5 dias seguidos ou acabar um percurso. Há fáceis, médias e difíceis. Não há pontos nem classificações.",
    link: { label: "Ver conquistas", to: "/conquistas" },
    relatedIds: ["platform-12", "platform-13"],
    popular: true,
  },
  {
    id: "platform-12",
    category: "platform",
    question: "Como ganho medalhas?",
    variations: [
      "como desbloqueio medalhas",
      "o que fazer para ter conquistas",
      "medalhas como ganhar",
      "quantas medalhas existem",
      "como funcionam os dias seguidos",
      "medalhas do meu ano",
      "o que e acertar a primeira",
    ],
    keywords: ["ganhar", "medalhas", "desbloquear", "completar", "condicoes"],
    answer:
      "Cada percurso tem 6 medalhas, da primeira aula ao percurso completo. As outras são para todos: aulas feitas, respostas certas, dias seguidos e simuladores. Na página Conquistas vês o que falta para cada uma.",
    link: { label: "Ver conquistas", to: "/conquistas" },
    relatedIds: ["platform-11", "platform-06"],
  },
  {
    id: "platform-13",
    category: "platform",
    question: "O que são os certificados?",
    variations: [
      "certificado e o que",
      "como obtenho um certificado",
      "posso imprimir um certificado",
      "certificados de percurso como funcionam",
    ],
    keywords: ["certificado", "percurso", "imprimir", "completo"],
    answer:
      "Quando concluis todas as aulas de um percurso, ganhas um certificado. Está na página Conquistas, e podes imprimi-lo ou guardá-lo em PDF.",
    link: { label: "Ver conquistas", to: "/conquistas" },
    relatedIds: ["platform-11", "platform-12"],
  },
  {
    id: "platform-14",
    category: "platform",
    question: "O que é a página O meu progresso?",
    variations: [
      "dashboard e o que",
      "painel de progresso o que mostra",
      "como vejo um resumo do meu progresso",
      "dashboard como funciona",
    ],
    keywords: ["dashboard", "painel", "resumo", "progresso", "visao"],
    answer:
      "É a página onde vês as aulas concluídas, os percursos, as medalhas e a atividade recente, com um atalho para continuares onde ficaste. Está no menu, a seguir a Conquistas.",
    link: { label: "Ver o meu progresso", to: "/dashboard" },
    relatedIds: ["platform-10", "platform-11"],
  },
  {
    id: "platform-15",
    category: "platform",
    question: "Posso exportar os meus dados?",
    variations: [
      "exportar dados como funciona",
      "descarregar uma copia dos meus dados",
      "backup do meu progresso como fazer",
      "guardar copia do progresso",
    ],
    keywords: ["exportar", "descarregar", "dados", "copia", "ficheiro"],
    answer:
      "Sim. Na página Conta podes exportar um ficheiro com o teu perfil, o teu progresso e as tuas conquistas. Se mudares de aparelho e não tiveres conta, importa esse ficheiro lá. Os dados que lá estiverem são substituídos, depois de confirmares.",
    link: { label: "Gerir os meus dados", to: "/conta" },
    relatedIds: ["platform-16", "platform-10"],
  },
  {
    id: "platform-16",
    category: "platform",
    question: "Como apago todos os meus dados?",
    variations: [
      "eliminar todos os dados como",
      "apagar o meu progresso e comecar de novo",
      "reset à plataforma como fazer",
      "quero limpar tudo o que guardei",
    ],
    keywords: ["apagar", "eliminar", "dados", "comecar", "zero"],
    answer:
      "Na página Conta, vai a Os meus dados, escolhe eliminar e confirma. Apaga o perfil, o progresso, as conquistas e, se tiveres a sessão iniciada, também a conta. Não dá para recuperar. Se quiseres guardar uma cópia, exporta os dados primeiro.",
    link: { label: "Gerir os meus dados", to: "/conta" },
    relatedIds: ["platform-15", "platform-10"],
  },
  {
    id: "platform-17",
    category: "platform",
    question: "Como ativo o modo escuro?",
    variations: [
      "modo escuro como ligar",
      "dark mode onde esta",
      "tema escuro como ativar",
      "mudar o tema da plataforma",
    ],
    keywords: ["modo", "escuro", "tema", "dark", "ativo"],
    answer:
      "Usa o botão do sol ou da lua, no menu, para mudares entre modo claro e escuro. A escolha fica guardada para a próxima visita.",
    link: { label: "Ver a minha conta", to: "/conta" },
    relatedIds: ["platform-01"],
  },
  {
    id: "platform-18",
    category: "platform",
    question: "Preciso de criar conta?",
    variations: [
      "tem de ser com login",
      "preciso de me registar",
      "ha contas de utilizador aqui",
    ],
    keywords: ["conta", "login", "registo", "palavra", "passe"],
    answer:
      "Não, o site funciona todo sem conta. Se criares uma, as tuas aulas e medalhas aparecem em qualquer computador onde entres, e o que já fizeste neste navegador passa para lá.",
    link: { label: "Ver a minha conta", to: "/conta" },
    relatedIds: ["platform-21", "security-11"],
    popular: true,
  },
  {
    id: "platform-19",
    category: "platform",
    question: "Funciona no telemóvel?",
    variations: [
      "posso usar no telemovel",
      "a plataforma funciona emmoveis",
      "e responsivo para tablet",
      "posso usar no ipad",
    ],
    keywords: ["telemovel", "celular", "tablet", "responsivo", "movel"],
    answer:
      "Sim. Funciona no telemóvel, no tablet e no computador. Não precisas de instalar nada.",
    link: { label: "Sobre o projeto", to: "/sobre" },
    relatedIds: ["platform-01", "platform-02"],
  },
  {
    id: "platform-20",
    category: "platform",
    question: "Para que serve o assistente?",
    variations: [
      "o que faz este assistente",
      "para que serve o chat de perguntas",
      "assistente faq como funciona",
      "o que posso perguntar aqui",
    ],
    keywords: ["assistente", "faq", "perguntas", "serve", "chat"],
    answer:
      "Responde a perguntas sobre dinheiro e sobre o ContaComigo, com textos das aulas e das perguntas frequentes. Podes pedir-lhe um exemplo ou que explique melhor. Não dá conselhos financeiros. Experimenta perguntar sobre juros ou orçamento.",
    link: { label: "Ver perguntas sugeridas", to: "/assistente" },
    relatedIds: ["about-05", "platform-02"],
  },
  {
    id: "platform-21",
    category: "platform",
    question: "Como crio uma conta e entro?",
    variations: [
      "como faco login no contacomigo",
      "como me registo",
      "iniciar sessao como",
      "como termino a sessao",
    ],
    keywords: ["criar", "entrar", "login", "registar", "sessao"],
    answer:
      "Na página Conta, escolhe Criar conta. Só precisas de um nome, um nome de utilizador, o teu percurso e uma palavra-passe. Depois entras com o nome de utilizador e a palavra-passe. Num computador partilhado, termina a sessão no fim.",
    link: { label: "Criar conta", to: "/criar-conta" },
    relatedIds: ["platform-18", "platform-22"],
  },
  {
    id: "platform-22",
    category: "platform",
    question: "Esqueci-me da palavra-passe. E agora?",
    variations: [
      "perdi a palavra passe",
      "recuperar palavra passe como",
      "nao consigo entrar na minha conta",
      "nao me lembro da password",
    ],
    keywords: ["esqueci", "palavra", "passe", "recuperar", "password"],
    answer:
      "Não dá para a recuperar, porque não pedimos email. Tens de criar uma conta nova, com outro nome de utilizador, e o progresso da antiga não passa para lá. Por isso, guarda bem a palavra-passe.",
    link: { label: "Criar conta", to: "/criar-conta" },
    relatedIds: ["platform-21", "security-11"],
  },
];
