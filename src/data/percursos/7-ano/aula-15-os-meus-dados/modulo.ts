import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 15 do 7.º ano — "Os meus dados". Texto em `modulo.html`. */
export const aula15: Module = buildModule(
  {
    id: "os-meus-dados",
    title: "Os meus dados",
    description: "Proteger os dados pessoais.",
    order: 15,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-partilhar-ou-nao",
        type: "classify",
        title: "Faz sentido ou é de desconfiar?",
        instructions: "Pensa em quem pede o dado e para quê. Depois escolhe.",
        config: {
          categories: [
            { id: "sentido", label: "Faz sentido" },
            { id: "desconfiar", label: "É de desconfiar" },
          ],
          items: [
            { id: "item-morada", label: "Uma loja online pede a morada para entregar a encomenda", correctCategoryId: "sentido" },
            { id: "item-lanterna", label: "Uma aplicação de lanterna pede os teus contactos", correctCategoryId: "desconfiar" },
            { id: "item-centro-saude", label: "O centro de saúde pede o número de utente", correctCategoryId: "sentido" },
            { id: "item-sorteio", label: "Um sorteio pede uma foto do cartão de cidadão", correctCategoryId: "desconfiar" },
            { id: "item-jogo", label: "Um jogador pede a tua palavra-passe para te dar moedas", correctCategoryId: "desconfiar" },
            { id: "item-mapas", label: "Uma aplicação de mapas pede a localização enquanto a usas", correctCategoryId: "sentido" },
          ],
        },
      },
      {
        id: "atividade-protecoes",
        type: "match-pairs",
        title: "Para que serve?",
        instructions: "Liga cada proteção ao que faz por ti.",
        config: {
          pairs: [
            { id: "par-pass", term: "Palavra-passe diferente em cada conta", definition: "Se uma for roubada, as outras contas continuam seguras" },
            { id: "par-2fa", term: "Verificação em dois passos", definition: "Pede mais um código a quem tenta entrar" },
            { id: "par-rgpd", term: "RGPD", definition: "Lei europeia que protege os dados pessoais" },
            { id: "par-cnpd", term: "CNPD", definition: "Entidade que vigia a proteção de dados em Portugal" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-15-1",
        type: "multiple-choice",
        prompt: "Qual destas palavras-passe é a mais segura?",
        options: [
          { id: "opt-a", label: "ines2013" },
          { id: "opt-b", label: "girafa-telhado-sopa-azul" },
          { id: "opt-c", label: "123456789" },
        ],
        correctOptionId: "opt-b",
        explanation: "É longa e as palavras não têm ligação entre si. Nomes, datas e números seguidos adivinham-se depressa.",
      },
      {
        id: "pergunta-15-2",
        type: "multiple-choice",
        prompt: "Uma loja tem a tua morada antiga. O que podes fazer, segundo o RGPD?",
        options: [
          { id: "opt-a", label: "Nada, os dados passam a ser da loja" },
          { id: "opt-b", label: "Pagar para os mudar" },
          { id: "opt-c", label: "Pedir que os corrija" },
        ],
        correctOptionId: "opt-c",
        explanation: "Tens o direito de ver e de corrigir os teus dados, e em regra é gratuito.",
      },
      {
        id: "pergunta-15-3",
        type: "true-false",
        prompt: "Uma aplicação grátis pode ganhar dinheiro com os dados de quem a usa.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Os dados servem, por exemplo, para escolher os anúncios que vês.",
      },
    ],
  },
  moduloHtml,
);
