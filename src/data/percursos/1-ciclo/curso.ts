import type { CoursePath } from "../../../types";
import { modulo1 } from "./modulo-1-o-que-e-o-dinheiro/modulo";
import { modulo2 } from "./modulo-2-moedas-e-notas/modulo";
import { modulo3 } from "./modulo-3-preciso-ou-quero/modulo";
import { modulo4 } from "./modulo-4-aprender-a-poupar/modulo";
import { modulo5 } from "./modulo-5-gastar-com-responsabilidade/modulo";
import { modulo6 } from "./modulo-6-o-meu-pequeno-plano/modulo";

/**
 * Percurso do 1.º Ciclo: junta os 6 módulos, cada um vindo da sua própria
 * pasta (`modulo-N-.../modulo.ts` + `modulo.html`).
 */
export const primeiroCiclo: CoursePath = {
  courseId: "primeiro-ciclo",
  modules: [modulo1, modulo2, modulo3, modulo4, modulo5, modulo6],
};
