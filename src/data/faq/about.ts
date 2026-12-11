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
      "O ContaComigo é uma plataforma educativa de literacia financeira em português: percursos de aprendizagem, simuladores e conquistas para aprender conceitos de finanças pessoais ao ritmo próprio. É gratuito, sem registos e funciona no navegador.",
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
      "É totalmente gratuito: sem pagamentos, assinaturas ou publicidade. Tudo — percursos, simuladores, conquistas e este assistente — está disponível sem custos e sem precisar de conta.",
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
      "O ContaComigo nasceu como um projeto pessoal de aprendizagem (um PAP), com o objetivo de tornar a literacia financeira acessível em português. A página Sobre conta a motivação e os princípios do projeto.",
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
      "Para toda a gente: há percursos desde o 1.º ciclo até adultos, com linguagem adaptada a cada etapa. Serve tanto para começar do zero como para rever conceitos — ninguém precisa de conhecimentos prévios.",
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
      "Não. O assistente explica conceitos e orienta-te para os percursos e simuladores, mas não dá conselhos financeiros nem recomendações pessoais — decisões sobre o teu dinheiro são tuas. É exatamente o que o aviso no topo da página recorda.",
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
      "Não é IA generativa. As respostas vêm de uma base de perguntas frequentes escrita a dedo pela equipa do projeto: o assistente apenas encontra a resposta mais próxima da tua pergunta. Se não houver resposta adequada, diz-o claramente em vez de inventar.",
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
      "Não. Não há servidores nem envio de dados: tudo o que escreves nos simuladores e percursos fica processado e guardado apenas no teu navegador. Podes confirmar e gerir isto na página da Conta.",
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
      "Sim — a plataforma foi pensada para funcionar também em contexto de sala de aula: sem registos, gratuita e com percursos alinhados com as etapas escolares. Os alunos podem usá-la em qualquer dispositivo com navegador.",
    link: { label: "Ver percursos", to: "/percursos" },
    relatedIds: ["about-01", "platform-02"],
  },
];
