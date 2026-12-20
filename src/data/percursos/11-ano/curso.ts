import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-tipos-de-credito/modulo";
import { aula2 } from "./aula-02-tan-taeg-e-mtic/modulo";
import { aula3 } from "./aula-03-fin-e-fine/modulo";
import { aula4 } from "./aula-04-taxa-fixa-ou-variavel/modulo";
import { aula5 } from "./aula-05-credito-a-habitacao/modulo";
import { aula6 } from "./aula-06-taxa-de-esforco/modulo";
import { aula7 } from "./aula-07-garantias/modulo";
import { aula8 } from "./aula-08-central-de-responsabilidades-de-credito/modulo";
import { aula9 } from "./aula-09-quando-nao-se-consegue-pagar/modulo";
import { aula10 } from "./aula-10-sobre-endividamento/modulo";
import { aula11 } from "./aula-11-leasing-ald-e-renting/modulo";
import { aula12 } from "./aula-12-contratos-de-trabalho/modulo";
import { aula13 } from "./aula-13-descontos-para-a-seguranca-social/modulo";
import { aula14 } from "./aula-14-o-que-a-seguranca-social-paga/modulo";
import { aula15 } from "./aula-15-trabalhador-independente/modulo";
import { aula16 } from "./aula-16-projeto-escolher-um-credito/modulo";

/**
 * Percurso do 11.º ano (Ensino Secundário): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const decimoPrimeiroAno: CoursePath = {
  courseId: "decimo-primeiro-ano",
  modules: [
    aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8,
    aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16,
  ],
};
