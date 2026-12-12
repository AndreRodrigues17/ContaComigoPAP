import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 13 do 6.º ano — "Influenciadores e anúncios". Texto em `modulo.html`. */
export const aula13: Module = buildModule(
  {
    id: "influenciadores-e-anuncios",
    title: "Influenciadores e anúncios",
    description: "Publicidade nas redes sociais.",
    order: 13,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-publicidade-ou-opiniao",
        type: "classify",
        title: "Publicidade ou opinião?",
        instructions: "Lê cada situação e diz se há sinais de publicidade ou se parece uma opinião independente.",
        config: {
          categories: [
            { id: "publicidade", label: "Publicidade" },
            { id: "opiniao", label: "Opinião independente" },
          ],
          items: [
            { id: "item-codigo", label: "\"Usem o meu código e têm 10% de desconto\"", correctCategoryId: "publicidade" },
            { id: "item-amiga", label: "Uma amiga conta-te o que achou do livro que comprou", correctCategoryId: "opiniao" },
            { id: "item-parceria", label: "Vídeo com a indicação \"parceria paga\"", correctCategoryId: "publicidade" },
            { id: "item-teste", label: "Alguém compra três marcas com o seu dinheiro e mostra vantagens e defeitos", correctCategoryId: "opiniao" },
            { id: "item-oferta", label: "\"A marca ofereceu-me estes ténis para vos mostrar\"", correctCategoryId: "publicidade" },
            { id: "item-patrocinado", label: "Publicação com a palavra \"patrocinado\"", correctCategoryId: "publicidade" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-13-1",
        type: "multiple-choice",
        prompt: "Porque é que as marcas pagam a influenciadores?",
        options: [
          { id: "opt-a", label: "Porque são obrigadas por lei" },
          { id: "opt-b", label: "Porque os seguidores confiam neles e podem comprar" },
          { id: "opt-c", label: "Para terem menos clientes" },
        ],
        correctOptionId: "opt-b",
        explanation: "A confiança dos seguidores ajuda a vender.",
      },
      {
        id: "pergunta-13-2",
        type: "multiple-choice",
        prompt: "Uma mochila de 30 € tem 10% de desconto com um código. Noutra loja, a mesma mochila custa 25 €. Onde fica mais barata?",
        options: [
          { id: "opt-a", label: "Com o código, a 20 €" },
          { id: "opt-b", label: "Na outra loja, a 25 €" },
          { id: "opt-c", label: "Custa o mesmo nas duas" },
        ],
        correctOptionId: "opt-b",
        explanation: "Com o código custa 27 € (30 € − 3 €). A outra loja é mais barata.",
      },
      {
        id: "pergunta-13-3",
        type: "true-false",
        prompt: "Quando um influenciador é pago para mostrar um produto, deve avisar que é publicidade.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. A publicidade tem de estar identificada.",
      },
    ],
  },
  moduloHtml,
);
