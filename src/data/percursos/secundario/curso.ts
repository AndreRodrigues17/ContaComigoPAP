import type { CoursePath } from "../../../types";
import { modulo1 } from "./modulo-1-financas-pessoais-e-o-primeiro-rendimento/modulo";
import { modulo2 } from "./modulo-2-orcamento-e-gestao-do-dinheiro/modulo";
import { modulo3 } from "./modulo-3-juros-compostos-e-poupanca-a-longo-prazo/modulo";
import { modulo4 } from "./modulo-4-credito-divida-e-decisoes-responsaveis/modulo";
import { modulo5 } from "./modulo-5-impostos-e-sistema-financeiro/modulo";
import { modulo6 } from "./modulo-6-risco-investimento-e-planeamento-financeiro/modulo";

/**
 * Percurso do Ensino Secundário: junta os 6 módulos, cada um vindo da sua
 * própria pasta (`modulo-N-.../modulo.ts` + `modulo.html`).
 */
export const ensinoSecundario: CoursePath = {
  courseId: "ensino-secundario",
  modules: [modulo1, modulo2, modulo3, modulo4, modulo5, modulo6],
};
