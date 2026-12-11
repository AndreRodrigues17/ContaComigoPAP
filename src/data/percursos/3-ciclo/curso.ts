import type { CoursePath } from "../../../types";
import { modulo1 } from "./modulo-1-bancos-e-contas-bancarias/modulo";
import { modulo2 } from "./modulo-2-orcamento-pessoal/modulo";
import { modulo3 } from "./modulo-3-juros-poupar-e-pedir-emprestado/modulo";
import { modulo4 } from "./modulo-4-inflacao-e-poder-de-compra/modulo";
import { modulo5 } from "./modulo-5-credito-e-divida/modulo";
import { modulo6 } from "./modulo-6-planear-o-futuro-financeiro/modulo";

/**
 * Percurso do 3.º Ciclo: junta os 6 módulos, cada um vindo da sua própria
 * pasta (`modulo-N-.../modulo.ts` + `modulo.html`).
 */
export const terceiroCiclo: CoursePath = {
  courseId: "terceiro-ciclo",
  modules: [modulo1, modulo2, modulo3, modulo4, modulo5, modulo6],
};
