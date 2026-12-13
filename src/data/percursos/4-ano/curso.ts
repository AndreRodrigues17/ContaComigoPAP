import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-a-historia-do-dinheiro/modulo";
import { aula2 } from "./aula-02-o-euro-na-europa/modulo";
import { aula3 } from "./aula-03-formas-de-pagar/modulo";
import { aula4 } from "./aula-04-o-multibanco/modulo";
import { aula5 } from "./aula-05-rendimentos-da-familia/modulo";
import { aula6 } from "./aula-06-despesas-da-familia/modulo";
import { aula7 } from "./aula-07-despesas-que-se-repetem/modulo";
import { aula8 } from "./aula-08-o-meu-primeiro-orcamento/modulo";
import { aula9 } from "./aula-09-poupar-primeiro/modulo";
import { aula10 } from "./aula-10-o-pacote-grande-compensa/modulo";
import { aula11 } from "./aula-11-leve-3-pague-2/modulo";
import { aula12 } from "./aula-12-o-talao-de-compra/modulo";
import { aula13 } from "./aula-13-quem-paga-a-escola-e-o-hospital/modulo";
import { aula14 } from "./aula-14-perder-partir-estragar/modulo";
import { aula15 } from "./aula-15-o-troco-a-mais/modulo";
import { aula16 } from "./aula-16-projeto-a-festa-da-turma/modulo";

/**
 * Percurso do 4.º ano (1.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const quartoAno: CoursePath = {
  courseId: "quarto-ano",
  modules: [aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8, aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16],
};
