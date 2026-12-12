import type { Module } from "../../../../types";
import { buildModule } from "../../../../utils/buildModule";
import moduloHtml from "./modulo.html?raw";

/** Aula 3 do 9.º ano — "O IVA a fundo". Texto em `modulo.html`. */
export const aula3: Module = buildModule(
  {
    id: "o-iva-a-fundo",
    title: "O IVA a fundo",
    description: "Taxas de 6%, 13% e 23% e porque são diferentes.",
    order: 3,
    lessonId: "licao-1",
    activities: [
      {
        id: "atividade-tirar-o-iva",
        type: "match-pairs",
        title: "Quanto é imposto?",
        instructions:
          "Divide o preço final por 1,06, 1,13 ou 1,23 para saber o preço sem IVA. Depois liga cada compra ao valor do IVA.",
        config: {
          pairs: [
            { id: "par-fruta", term: "Fruta de 5,30 € (6%)", definition: "0,30 € de IVA" },
            { id: "par-almoco", term: "Almoço de 11,30 € (13%)", definition: "1,30 € de IVA" },
            { id: "par-cinto", term: "Cinto de 12,30 € (23%)", definition: "2,30 € de IVA" },
            { id: "par-auscultadores", term: "Auscultadores de 36,90 € (23%)", definition: "6,90 € de IVA" },
          ],
        },
      },
      {
        id: "atividade-iva-a-entregar",
        type: "balance",
        title: "Quanto IVA entrega a loja?",
        instructions:
          "O IVA cobrado aos clientes entra e o IVA pago aos fornecedores sai. Calcula quanto sobra para entregar ao Estado.",
        config: {
          startingBalanceCents: 0,
          movements: [
            { id: "mov-vendas-loja", label: "IVA cobrado nas vendas da loja", amountCents: 92000, correctType: "receita" },
            { id: "mov-vendas-online", label: "IVA cobrado nas vendas online", amountCents: 23000, correctType: "receita" },
            { id: "mov-compras", label: "IVA pago nas compras ao fornecedor", amountCents: 57500, correctType: "despesa" },
            { id: "mov-luz", label: "IVA pago noutras despesas da loja", amountCents: 4600, correctType: "despesa" },
          ],
        },
      },
    ],
    questions: [
      {
        id: "pergunta-3-1",
        type: "multiple-choice",
        prompt: "Um casaco custa 73,80 € com IVA de 23%. Qual é o preço sem IVA?",
        options: [
          { id: "opt-a", label: "50,80 €" },
          { id: "opt-b", label: "56,83 €" },
          { id: "opt-c", label: "60 €" },
        ],
        correctOptionId: "opt-c",
        explanation: "73,80 ÷ 1,23 = 60 €. O IVA são 13,80 €.",
      },
      {
        id: "pergunta-3-2",
        type: "multiple-choice",
        prompt: "Porque é que o pão paga só 6% de IVA?",
        options: [
          { id: "opt-a", label: "Porque é barato de fazer" },
          { id: "opt-b", label: "Porque é um bem essencial, de que todos precisam" },
          { id: "opt-c", label: "Porque as padarias não pagam impostos" },
        ],
        correctOptionId: "opt-b",
        explanation: "Uma taxa alta no pão pesava mais nas famílias com menos dinheiro.",
      },
      {
        id: "pergunta-3-3",
        type: "true-false",
        prompt: "O IVA que pagas numa loja é lucro para o dono.",
        options: [
          { id: "opt-verdadeiro", label: "Verdadeiro" },
          { id: "opt-falso", label: "Falso" },
        ],
        correctOptionId: "opt-falso",
        explanation: "A frase é falsa. A loja cobra o IVA, mas tem de o entregar ao Estado.",
      },
    ],
  },
  moduloHtml,
);
