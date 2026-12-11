import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 11 do 3.º ano — "O que querem os anúncios?". Texto em `modulo.html`. */
export const aula11: Module = buildModule(
  {
    id: "o-que-querem-os-anuncios",
    title: "O que querem os anúncios?",
    description: "Publicidade feita para crianças.",
    order: 11,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-truque-ou-informacao",
        type: "classify",
        title: "Truque ou informação?",
        instructions: "Cada frase descreve uma parte de um anúncio. É um truque para vender ou é uma informação útil?",
        config: {
          categories: [
            { id: "truque", label: "Truque para vender" },
            { id: "informacao", label: "Informação útil" },
          ],
          items: [
            { id: "item-maior", label: "O brinquedo parece maior do que é", correctCategoryId: "truque" },
            { id: "item-preco", label: "Diz quanto custa", correctCategoryId: "informacao" },
            { id: "item-felizes", label: "Crianças sempre a rir e a saltar", correctCategoryId: "truque" },
            { id: "item-idade", label: "Diz a idade recomendada", correctCategoryId: "informacao" },
            { id: "item-musica", label: "Música que fica no ouvido", correctCategoryId: "truque" },
            { id: "item-pilhas", label: "Diz \"pilhas não incluídas\"", correctCategoryId: "informacao" },
            { id: "item-so-hoje", label: "Diz \"só hoje!\" para termos pressa", correctCategoryId: "truque" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-11-1",
        type: "multiple-choice",
        prompt: "Qual é o objetivo de um anúncio?",
        options: [
          { id: "opt-a", label: "Convencer-nos a comprar" },
          { id: "opt-b", label: "Ensinar matemática" },
          { id: "opt-c", label: "Dar brinquedos de graça" },
        ],
        correctOptionId: "opt-a",
        explanation: "Certo! Os anúncios são feitos pelas empresas para venderem os seus produtos.",
      },
      {
        id: "pergunta-11-2",
        type: "true-false",
        prompt: "Nos anúncios, os brinquedos aparecem sempre exatamente como são na realidade.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "Falso! Muitas vezes usam efeitos especiais para os brinquedos parecerem maiores ou mais rápidos.",
      },
      {
        id: "pergunta-11-3",
        type: "multiple-choice",
        prompt: "Viste um anúncio de um jogo muito giro. O que deves fazer antes de o pedir?",
        options: [
          { id: "opt-a", label: "Pedir logo, antes que acabe" },
          { id: "opt-b", label: "Pensar se preciso mesmo e ler as letras pequenas" },
          { id: "opt-c", label: "Ver o anúncio mais vezes" },
        ],
        correctOptionId: "opt-b",
        explanation: "Isso mesmo! Pensar com calma ajuda a não cair nos truques do anúncio.",
      },
    ],
  },
  moduloHtml,
);
