import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-tipos-de-rendimento/modulo";
import { aula2 } from "./aula-02-despesas-fixas-variaveis-e-ocasionais/modulo";
import { aula3 } from "./aula-03-orcamento-em-excel-1/modulo";
import { aula4 } from "./aula-04-orcamento-em-excel-2/modulo";
import { aula5 } from "./aula-05-a-regra-50-30-20/modulo";
import { aula6 } from "./aula-06-o-extrato-bancario/modulo";
import { aula7 } from "./aula-07-tipos-de-conta/modulo";
import { aula8 } from "./aula-08-deposito-a-prazo/modulo";
import { aula9 } from "./aula-09-tanb-e-tanl/modulo";
import { aula10 } from "./aula-10-juros-compostos/modulo";
import { aula11 } from "./aula-11-inflacao-e-juro-real/modulo";
import { aula12 } from "./aula-12-cambio/modulo";
import { aula13 } from "./aula-13-comissoes/modulo";
import { aula14 } from "./aula-14-phishing-e-burlas/modulo";
import { aula15 } from "./aula-15-os-meus-dados/modulo";
import { aula16 } from "./aula-16-projeto-poupar-durante-um-ano/modulo";

/**
 * Percurso do 7.º ano (3.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const setimoAno: CoursePath = {
  courseId: "setimo-ano",
  modules: [
    aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8,
    aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16,
  ],
};
