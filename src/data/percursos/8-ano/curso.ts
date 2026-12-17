import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-como-funciona-uma-empresa/modulo";
import { aula2 } from "./aula-02-como-se-forma-um-preco/modulo";
import { aula3 } from "./aula-03-do-fornecedor-ao-cliente/modulo";
import { aula4 } from "./aula-04-saldos-e-promocoes/modulo";
import { aula5 } from "./aula-05-tecnicas-de-venda/modulo";
import { aula6 } from "./aula-06-garantia-e-devolucoes/modulo";
import { aula7 } from "./aula-07-ler-um-contrato/modulo";
import { aula8 } from "./aula-08-quem-vigia-os-mercados/modulo";
import { aula9 } from "./aula-09-o-cartao-de-credito/modulo";
import { aula10 } from "./aula-10-o-que-e-uma-divida/modulo";
import { aula11 } from "./aula-11-comprar-a-prestacoes/modulo";
import { aula12 } from "./aula-12-o-que-e-um-seguro/modulo";
import { aula13 } from "./aula-13-seguros-obrigatorios-e-facultativos/modulo";
import { aula14 } from "./aula-14-fundo-de-emergencia/modulo";
import { aula15 } from "./aula-15-etica-nos-negocios/modulo";
import { aula16 } from "./aula-16-projeto-mini-empresa/modulo";

/**
 * Percurso do 8.º ano (3.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const oitavoAno: CoursePath = {
  courseId: "oitavo-ano",
  modules: [
    aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8,
    aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16,
  ],
};
