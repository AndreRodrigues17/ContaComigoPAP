import type { CoursePath } from "../../../types";
import { modulo1 } from "./modulo-1-orcamento-familiar/modulo";
import { modulo2 } from "./modulo-2-poupanca-e-fundo-de-emergencia/modulo";
import { modulo3 } from "./modulo-3-credito-emprestimos-e-dividas/modulo";
import { modulo4 } from "./modulo-4-habitacao-e-grandes-decisoes/modulo";
import { modulo5 } from "./modulo-5-impostos-rendimentos-e-protecao/modulo";
import { modulo6 } from "./modulo-6-reforma-investimento-e-planeamento/modulo";

/**
 * Percurso de Adultos: junta os 6 módulos, cada um vindo da sua própria
 * pasta (`modulo-N-.../modulo.ts` + `modulo.html`).
 */
export const adultos: CoursePath = {
  courseId: "adultos",
  modules: [modulo1, modulo2, modulo3, modulo4, modulo5, modulo6],
};
