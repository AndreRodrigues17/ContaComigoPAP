/**
 * FAQ — Sobre o projeto ContaComigo (Fase 11).
 */
import type { FaqEntry } from "../../types";

export const aboutFaq: FaqEntry[] = [
  {
    id: "about-01",
    category: "about",
    question: "O que é o ContaComigo?",
    variations: [
      "o que e contacomigo",
      "contacomigo e o que",
      "falem me sobre este projeto",
      "qual e o objetivo do contacomigo",
    ],
    keywords: ["contacomigo", "projeto", "plataforma", "educacao", "financas"],
    answer:
      "O ContaComigo ajuda-te a aprender a lidar com dinheiro. Tem percursos com aulas curtas, simuladores para fazeres contas e conquistas para veres o que já fizeste. É grátis, funciona no navegador e só crias conta se quiseres.",
    link: { label: "Sobre o projeto", to: "/sobre" },
    relatedIds: ["about-02", "about-03"],
    popular: true,
  },
  {
    id: "about-02",
    category: "about",
    question: "O ContaComigo é gratuito?",
    variations: [
      "custa dinheiro usar o contacomigo",
      "tem de pagar para usar",
      "e gratis o contacomigo",
      "ha versao paga",
      "isto custa dinheiro",
    ],
    keywords: ["gratis", "custa", "pagar", "preco", "gratuito"],
    answer:
      "Sim. Os percursos, os simuladores, as conquistas e este assistente são grátis. Não há publicidade nem subscrições, e não precisas de criar conta.",
    link: { label: "Sobre o projeto", to: "/sobre" },
    relatedIds: ["about-01", "platform-18"],
  },
  {
    id: "about-03",
    category: "about",
    question: "Quem criou o ContaComigo?",
    variations: [
      "quem fez o contacomigo",
      "quem desenvolveu a plataforma",
      "qual e a origem do projeto",
      "quem esta atras disto",
    ],
    keywords: ["quem", "criou", "projeto", "pap", "autor"],
    answer:
      "O ContaComigo nasceu como Prova de Aptidão Profissional (PAP), para tornar a literacia financeira mais acessível em português. A página Sobre explica o projeto.",
    link: { label: "Sobre o projeto", to: "/sobre" },
    relatedIds: ["about-01", "about-04"],
  },
  {
    id: "about-04",
    category: "about",
    question: "Para quem é o ContaComigo?",
    variations: [
      "quem pode usar o contacomigo",
      "e para criancas ou adultos",
      "qual e o publico do contacomigo",
      "serve para quem nao sabe nada de financas",
    ],
    keywords: ["publico", "criancas", "adultos", "idade", "iniciantes", "contacomigo"],
    answer:
      "Para toda a gente. Há um percurso para cada ano, do 3.º ao 12.º, e um para adultos. Não precisas de saber nada antes de começar.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["platform-05", "about-01"],
  },
  {
    id: "about-05",
    category: "about",
    question: "O assistente dá conselhos financeiros?",
    variations: [
      "posso pedir conselho ao assistente",
      "o assistente me diz onde investir",
      "e aconselhamento financeiro",
      "devo fazer o que o assistente diz",
    ],
    keywords: ["conselho", "aconselhamento", "assistente", "investir", "decisao"],
    answer:
      "Não. O assistente explica conceitos e mostra-te aulas e simuladores, mas não diz o que deves fazer com o teu dinheiro. Essa decisão é tua.",
    link: { label: "Sobre o projeto", to: "/sobre" },
    relatedIds: ["investing-10", "about-06"],
    popular: true,
  },
  {
    id: "about-06",
    category: "about",
    question: "O assistente é inteligência artificial?",
    variations: [
      "isto e chatgpt",
      "o assistente usa ia",
      "quem escreve as respostas do assistente",
      "e ia generativa",
    ],
    keywords: ["ia", "inteligencia", "artificial", "respostas", "escritas"],
    answer:
      "Não é como o ChatGPT. Um programa analisa as palavras da tua pergunta e procura, nas aulas e nas perguntas frequentes, o texto que melhor responde. Não inventa frases: tudo o que diz foi escrito para o projeto.",
    link: { label: "Sobre o projeto", to: "/sobre" },
    relatedIds: ["about-05", "platform-20"],
  },
  {
    id: "about-07",
    category: "about",
    question: "Os dados que introduzo vão para a internet?",
    variations: [
      "os valores que meto sao enviados para algum servidor",
      "privacidade dos valores nos simuladores",
      "os meus dados ficam no meu dispositivo",
      "ha servidores com as minhas informacoes",
    ],
    keywords: ["dados", "servidor", "internet", "dispositivo", "privacidade"],
    answer:
      "Os valores que escreves nos simuladores nunca saem do teu navegador. As perguntas que fazes ao assistente também não. Se criares conta, o servidor guarda o teu nome, o percurso, o teu progresso e a palavra-passe, de forma que ninguém a consegue ler. Na página Conta podes apagar tudo.",
    link: { label: "Gerir os meus dados", to: "/conta" },
    relatedIds: ["security-11", "platform-15"],
  },
  {
    id: "about-08",
    category: "about",
    question: "Posso usar o ContaComigo na escola?",
    variations: [
      "usar na aula com alunos e possivel",
      "professores podem usar o contacomigo",
      "serve para trabalho de escola",
      "usar em sala de aula",
    ],
    keywords: ["escola", "professor", "aula", "alunos", "trabalho"],
    answer:
      "Sim. É grátis, não obriga a criar conta e tem um percurso para cada ano, do 3.º ao 12.º. Os alunos podem usá-lo em qualquer aparelho com navegador.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["about-01", "platform-02"],
  },
];
