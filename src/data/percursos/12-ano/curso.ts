import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-o-que-e-o-irs/modulo";
import { aula2 } from "./aula-02-escaloes-de-irs/modulo";
import { aula3 } from "./aula-03-retencao-na-fonte/modulo";
import { aula4 } from "./aula-04-deducoes-a-coleta/modulo";
import { aula5 } from "./aula-05-entregar-o-irs/modulo";
import { aula6 } from "./aula-06-irs-jovem/modulo";
import { aula7 } from "./aula-07-impostos-da-casa/modulo";
import { aula8 } from "./aula-08-impostos-do-carro/modulo";
import { aula9 } from "./aula-09-impostos-sobre-a-poupanca/modulo";
import { aula10 } from "./aula-10-o-recibo-de-vencimento-completo/modulo";
import { aula11 } from "./aula-11-subsidios-de-ferias-e-de-natal/modulo";
import { aula12 } from "./aula-12-a-reforma/modulo";
import { aula13 } from "./aula-13-fundos-e-etf/modulo";
import { aula14 } from "./aula-14-seguros-para-a-vida-adulta/modulo";
import { aula15 } from "./aula-15-criar-o-proprio-negocio/modulo";
import { aula16 } from "./aula-16-projeto-final/modulo";

/**
 * Percurso do 12.º ano (Ensino Secundário): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const decimoSegundoAno: CoursePath = {
  courseId: "decimo-segundo-ano",
  modules: [
    aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8,
    aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16,
  ],
};
