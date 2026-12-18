import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-para-que-servem-os-impostos/modulo";
import { aula2 } from "./aula-02-impostos-diretos-e-indiretos/modulo";
import { aula3 } from "./aula-03-o-iva-a-fundo/modulo";
import { aula4 } from "./aula-04-fatura-com-nif/modulo";
import { aula5 } from "./aula-05-impostos-escondidos-no-preco/modulo";
import { aula6 } from "./aula-06-bruto-e-liquido/modulo";
import { aula7 } from "./aula-07-o-primeiro-trabalho/modulo";
import { aula8 } from "./aula-08-fugir-aos-impostos/modulo";
import { aula9 } from "./aula-09-bce-e-banco-de-portugal/modulo";
import { aula10 } from "./aula-10-a-bolsa/modulo";
import { aula11 } from "./aula-11-obrigacoes/modulo";
import { aula12 } from "./aula-12-risco-rendibilidade-e-liquidez/modulo";
import { aula13 } from "./aula-13-diversificar/modulo";
import { aula14 } from "./aula-14-certificados-de-aforro-e-do-tesouro/modulo";
import { aula15 } from "./aula-15-investimentos-milagre/modulo";
import { aula16 } from "./aula-16-projeto-carteira-a-fingir/modulo";

/**
 * Percurso do 9.º ano (3.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const nonoAno: CoursePath = {
  courseId: "nono-ano",
  modules: [
    aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8,
    aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16,
  ],
};
