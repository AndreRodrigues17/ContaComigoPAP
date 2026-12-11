import type { CoursePath } from "../../../types";
import { modulo1 } from "./modulo-1-de-onde-vem-o-dinheiro/modulo";
import { modulo2 } from "./modulo-2-necessidades-desejos-prioridades/modulo";
import { modulo3 } from "./modulo-3-receitas-e-despesas/modulo";
import { modulo4 } from "./modulo-4-fazer-um-orcamento-simples/modulo";
import { modulo5 } from "./modulo-5-poupar-com-objetivos/modulo";
import { modulo6 } from "./modulo-6-comprar-com-cabeca/modulo";

/**
 * Percurso do 2.º Ciclo: junta os 6 módulos, cada um vindo da sua própria
 * pasta (`modulo-N-.../modulo.ts` + `modulo.html`).
 */
export const segundoCiclo: CoursePath = {
  courseId: "segundo-ciclo",
  modules: [modulo1, modulo2, modulo3, modulo4, modulo5, modulo6],
};
