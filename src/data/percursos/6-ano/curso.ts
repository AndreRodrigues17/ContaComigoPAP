import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-meios-de-pagamento/modulo";
import { aula2 } from "./aula-02-cartoes-para-jovens/modulo";
import { aula3 } from "./aula-03-o-pin-e-segredo/modulo";
import { aula4 } from "./aula-04-comprar-online/modulo";
import { aula5 } from "./aula-05-a-regra-das-48-horas/modulo";
import { aula6 } from "./aula-06-a-lista-de-desejos/modulo";
import { aula7 } from "./aula-07-barato-ou-bom/modulo";
import { aula8 } from "./aula-08-o-que-deixo-de-fazer/modulo";
import { aula9 } from "./aula-09-plano-de-poupanca/modulo";
import { aula10 } from "./aula-10-juros-simples/modulo";
import { aula11 } from "./aula-11-porque-e-que-os-precos-sobem/modulo";
import { aula12 } from "./aula-12-o-iva/modulo";
import { aula13 } from "./aula-13-influenciadores-e-anuncios/modulo";
import { aula14 } from "./aula-14-compras-dentro-dos-jogos/modulo";
import { aula15 } from "./aula-15-reclamar-bem/modulo";
import { aula16 } from "./aula-16-projeto-a-visita-de-estudo/modulo";

/**
 * Percurso do 6.º ano (2.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const sextoAno: CoursePath = {
  courseId: "sexto-ano",
  modules: [aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8, aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16],
};
