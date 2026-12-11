import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-o-que-e-o-dinheiro/modulo";
import { aula2 } from "./aula-02-moedas-e-notas-do-euro/modulo";
import { aula3 } from "./aula-03-pagar-e-receber-o-troco/modulo";
import { aula4 } from "./aula-04-preciso-ou-quero/modulo";
import { aula5 } from "./aula-05-de-onde-vem-o-dinheiro-da-familia/modulo";
import { aula6 } from "./aula-06-nao-da-para-ter-tudo/modulo";
import { aula7 } from "./aula-07-o-mealheiro/modulo";
import { aula8 } from "./aula-08-quantas-semanas-faltam/modulo";
import { aula9 } from "./aula-09-ir-as-compras-com-uma-lista/modulo";
import { aula10 } from "./aula-10-o-mesmo-produto-precos-diferentes/modulo";
import { aula11 } from "./aula-11-o-que-querem-os-anuncios/modulo";
import { aula12 } from "./aula-12-emprestar-e-devolver/modulo";
import { aula13 } from "./aula-13-partilhar-e-ajudar/modulo";
import { aula14 } from "./aula-14-nao-desperdicar/modulo";
import { aula15 } from "./aula-15-e-se-acontecer-um-imprevisto/modulo";
import { aula16 } from "./aula-16-projeto-a-loja-da-turma/modulo";

/**
 * Percurso do 3.º ano (1.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const terceiroAno: CoursePath = {
  courseId: "terceiro-ano",
  modules: [aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8, aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16],
};
