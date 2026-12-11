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
      "O ContaComigo tem percursos de aprendizagem por etapas de vida, sete simuladores financeiros, um dashboard de progresso e conquistas. Tudo a trabalhar conceitos de finanças pessoais, sem aconselhamento e sem marcas reais. Começa pela página de Percursos.",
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
      "Vai a Percursos, escolhe a etapa que te corresponde (do 1.º ciclo ao percurso adulto) e entra no primeiro módulo. Depois experimenta os simuladores ligados aos temas que aprenderes. O teu progresso fica guardado no dispositivo, sem precisar de conta.",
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
      "Os percursos são sequências de módulos organizadas por etapas de vida: 1.º ciclo, 2.º ciclo, 3.º ciclo, secundário e adultos. Cada módulo junta explicação, exercícios interativos e quiz. Podes seguir a tua etapa ou explorar outras.",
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
      "São cinco percursos: 1.º Ciclo, 2.º Ciclo, 3.º Ciclo, Secundário e Adultos — cada um com seis módulos, trinta módulos no total. A página de Percursos mostra todos com o teu progresso em cada um.",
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
      "Os três primeiros percursos seguem os ciclos do ensino básico, o secundário acompanha o ensino secundário e o percurso Adultos aborda temas como orçamento familiar, crédito à habitação e reforma. Podes usar qualquer um — a recomendação é seguir o que corresponde à tua etapa.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-03", "platform-04"],
  },
  {
    id: "platform-06",
    category: "platform",
    question: "Posso repetir módulos ou exercícios?",
    variations: [
      "posso repetir um modulo",
      "refazer exercicios e possivel",
      "repetir quiz quantas vezes quiser",
      "voltar a um modulo ja feito",
    ],
    keywords: ["repetir", "refazer", "modulo", "quiz", "vezes"],
    answer:
      "Sim — os módulos podem ser repetidos quantas vezes quiseres, e refazer um quiz atualiza o resultado. Repetir é parte natural de aprender; o progresso mantém o teu melhor estado. Não há penalização por voltar atrás.",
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
      "Os simuladores são ferramentas interativas para experimentares cenários sem riscos: poupança com objetivo, juros simples e compostos, inflação, orçamento, crédito e investimento. Mudam os números, mudam as consequências — sem gastar nada.",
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
      "São sete: Poupança, Juros simples, Juros compostos, Inflação, Orçamento, Crédito e Investimento. Ficam todas reunidas na página de Ferramentas, com o teu estado de utilização de cada uma.",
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
      "Indica o valor do objetivo e o prazo: o simulador calcula quanto precisas de poupar por mês. Se preferires, dá o valor mensal e vê em quanto tempo chegas ao objetivo. É a ponte direta entre o módulo Poupar com objetivos e a prática.",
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
      "O progresso (módulos completos, exercícios feitos, simuladores usados) guarda-se automaticamente no teu navegador, no teu dispositivo. Está visível na página da Conta e no Dashboard. Se apagares os dados, o progresso volta ao início.",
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
      "As conquistas são marcos do teu caminho: completar o primeiro módulo, terminar um percurso, experimentar todos os simuladores. Não há pontos nem rankings — cada medalha marca uma etapa real de aprendizagem e fica registada na página de Conquistas.",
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
    ],
    keywords: ["ganhar", "medalhas", "desbloquear", "completar", "condicoes"],
    answer:
      "Cada medalha tem a sua condição: completar cinco módulos, quinze módulos, terminar cada percurso, usar todos os simuladores... A página de Conquistas lista-as com o estado de cada uma. Vais desbloqueando naturalmente ao aprenderes.",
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
      "Quando completas um percurso inteiro, ganhas um certificado que podes ver e imprimir na página de Conquistas. É o reconhecimento do percurso completo — cada percurso tem o seu.",
    link: { label: "Ver conquistas", to: "/conquistas" },
    relatedIds: ["platform-11", "platform-12"],
  },
  {
    id: "platform-14",
    category: "platform",
    question: "O que é o Dashboard?",
    variations: [
      "dashboard e o que",
      "painel de progresso o que mostra",
      "como vejo um resumo do meu progresso",
      "dashboard como funciona",
    ],
    keywords: ["dashboard", "painel", "resumo", "progresso", "visao"],
    answer:
      "O Dashboard é o teu painel de resumo: módulos completos, percursos terminados, medalhas e atividade recente, com atalhos para continuar onde ficaste. Fica na barra de navegação, entre Ferramentas e Conquistas.",
    link: { label: "Abrir Dashboard", to: "/dashboard" },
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
      "Sim. Na página da Conta podes exportar um ficheiro com todos os teus dados (perfil, progresso, conquistas), útil para guardar cópia ou mudar de dispositivo. Também podes importar um ficheiro exportado antes, substituindo os dados atuais após confirmação.",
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
      "Na página da Conta, a opção Eliminar todos os dados apaga perfil, progresso, conquistas e históricos do teu navegador, com confirmação prévia. É irreversível — se quiseres guardar algo antes, exporta primeiro o ficheiro de dados.",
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
      "O botão de tema está na barra de navegação, com o desenho de uma lua: um toque alterna entre modo claro e escuro. A escolha fica guardada para as próximas visitas, e o assistente também respeita o tema.",
    link: { label: "Ver a minha conta", to: "/conta" },
    relatedIds: ["platform-01"],
  },
  {
    id: "platform-18",
    category: "platform",
    question: "Preciso de criar conta ou palavra-passe?",
    variations: [
      "tem de ser com login",
      "preciso de me registar",
      "como faco login no contacomigo",
      "ha contas de utilizador aqui",
    ],
    keywords: ["conta", "login", "registo", "palavra", "passe"],
    answer:
      "Não. O ContaComigo não tem logins nem palavras-passe: tudo fica guardado apenas no teu navegador, no teu dispositivo. Isso significa que não há nada para esquecer — mas também que limpar os dados do navegador apaga o progresso (por isso existe a exportação).",
    link: { label: "Ver a minha conta", to: "/conta" },
    relatedIds: ["platform-15", "security-11"],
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
      "Sim: todo o ContaComigo, incluindo este assistente, está preparado para telemóvel, tablet e computador — desde ecrãs pequenos a grandes, em modo claro e escuro. Nada precisa de instalar: funciona direto no navegador.",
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
      "Este assistente responde a perguntas frequentes sobre finanças pessoais e sobre a própria plataforma, a partir de uma base de respostas escrita — não é IA generativa nem dá conselhos financeiros. Experimenta perguntar sobre juros, orçamento ou como usar os simuladores.",
    link: { label: "Ver perguntas sugeridas", to: "/assistente" },
    relatedIds: ["about-05", "platform-02"],
  },
];
