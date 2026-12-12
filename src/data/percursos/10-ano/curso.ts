import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-sair-de-casa/modulo";
import { aula2 } from "./aula-02-excel-avancado/modulo";
import { aula3 } from "./aula-03-ler-uma-fatura/modulo";
import { aula4 } from "./aula-04-mudar-de-fornecedor/modulo";
import { aula5 } from "./aula-05-arrendar-casa/modulo";
import { aula6 } from "./aula-06-carro-ou-transportes/modulo";
import { aula7 } from "./aula-07-cartao-de-credito-a-fundo/modulo";
import { aula8 } from "./aula-08-descoberto-bancario/modulo";
import { aula9 } from "./aula-09-escolher-um-banco/modulo";
import { aula10 } from "./aula-10-contas-com-mais-titulares/modulo";
import { aula11 } from "./aula-11-debitos-diretos/modulo";
import { aula12 } from "./aula-12-cheques/modulo";
import { aula13 } from "./aula-13-saldo-disponivel-e-contabilistico/modulo";
import { aula14 } from "./aula-14-roubo-de-identidade/modulo";
import { aula15 } from "./aula-15-consumo-responsavel/modulo";
import { aula16 } from "./aula-16-projeto-viver-sozinho/modulo";

/**
 * Percurso do 10.º ano (Ensino Secundário): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const decimoAno: CoursePath = {
  courseId: "decimo-ano",
  modules: [
    aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8,
    aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16,
  ],
};
