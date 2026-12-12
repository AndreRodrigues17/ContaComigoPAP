import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 5 do 9.º ano — "Impostos escondidos no preço". Texto em `modulo.html`. */
export const aula5: Module = buildModule(
  {
    id: "impostos-escondidos-no-preco",
    title: "Impostos escondidos no preço",
    description: "Combustíveis, tabaco, álcool e bebidas açucaradas.",
    order: 5,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-imposto-especial",
        type: "classify",
        title: "Tem imposto especial?",
        instructions: "Diz que produtos pagam um imposto especial, além do IVA.",
        config: {
          categories: [
            { id: "especial", label: "IVA e imposto especial" },
            { id: "so-iva", label: "Só IVA" },
          ],
          items: [
            { id: "item-gasoleo", label: "Gasóleo", correctCategoryId: "especial" },
            { id: "item-caderno", label: "Caderno", correctCategoryId: "so-iva" },
            { id: "item-refrigerante", label: "Refrigerante com açúcar", correctCategoryId: "especial" },
            { id: "item-cerveja", label: "Cerveja", correctCategoryId: "especial" },
            { id: "item-agua", label: "Garrafa de água", correctCategoryId: "so-iva" },
            { id: "item-tabaco", label: "Maço de tabaco", correctCategoryId: "especial" },
          ],
        },
      },
      {
        id: "atividade-vinte-litros",
        type: "match-pairs",
        title: "O que pagas em 20 litros?",
        instructions:
          "Em 20 litros (valores de exemplo), o combustível e a margem custam 20 € e o ISP com a taxa de carbono custa 10 €. O IVA é 23% sobre a soma dos dois. Liga cada parte ao valor.",
        config: {
          pairs: [
            { id: "par-sem-iva", term: "Preço antes do IVA", definition: "30 €" },
            { id: "par-iva", term: "IVA", definition: "6,90 €" },
            { id: "par-total", term: "Preço na bomba", definition: "36,90 €" },
            { id: "par-impostos", term: "Total de impostos", definition: "16,90 €" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-5-1",
        type: "multiple-choice",
        prompt: "Abasteces 40 €, e 47% são impostos. Quanto vai para o Estado?",
        options: [
          { id: "opt-a", label: "9,20 €" },
          { id: "opt-b", label: "18,80 €" },
          { id: "opt-c", label: "47 €" },
        ],
        correctOptionId: "opt-b",
        explanation: "40 × 0,47 = 18,80 €.",
      },
      {
        id: "pergunta-5-2",
        type: "multiple-choice",
        prompt: "Além de juntar dinheiro, para que serve o imposto sobre as bebidas com açúcar?",
        options: [
          { id: "opt-a", label: "Para as pessoas beberem menos açúcar" },
          { id: "opt-b", label: "Para pagar as máquinas de venda" },
          { id: "opt-c", label: "Para dar lucro às marcas" },
        ],
        correctOptionId: "opt-a",
        explanation: "O preço mais alto faz algumas pessoas escolherem outra bebida, e leva as marcas a pôr menos açúcar.",
      },
      {
        id: "pergunta-5-3",
        type: "true-false",
        prompt: "Na gasolina, o IVA calcula-se também sobre o ISP.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-verdadeiro",
        explanation: "A frase é verdadeira. Paga-se um imposto em cima de outro.",
      },
    ],
  },
  moduloHtml,
);
