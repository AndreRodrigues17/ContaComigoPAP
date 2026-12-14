import type { CoursePath } from "../../../types";
import { aula1 } from "./aula-01-para-que-serve-o-dinheiro/modulo";
import { aula2 } from "./aula-02-o-que-faz-um-banco/modulo";
import { aula3 } from "./aula-03-a-conta-bancaria/modulo";
import { aula4 } from "./aula-04-entradas-e-saidas/modulo";
import { aula5 } from "./aula-05-o-meu-dinheiro/modulo";
import { aula6 } from "./aula-06-o-orcamento-do-mes/modulo";
import { aula7 } from "./aula-07-diario-de-despesas/modulo";
import { aula8 } from "./aula-08-objetivos-de-poupanca/modulo";
import { aula9 } from "./aula-09-o-banco-paga-te/modulo";
import { aula10 } from "./aula-10-pedir-emprestado-custa/modulo";
import { aula11 } from "./aula-11-como-ganha-dinheiro-uma-loja/modulo";
import { aula12 } from "./aula-12-quanto-custa-fazer-um-produto/modulo";
import { aula13 } from "./aula-13-os-truques-das-lojas/modulo";
import { aula14 } from "./aula-14-os-meus-direitos-ao-comprar/modulo";
import { aula15 } from "./aula-15-dinheiro-e-amigos/modulo";
import { aula16 } from "./aula-16-projeto-a-feira-da-turma/modulo";

/**
 * Percurso do 5.º ano (2.º Ciclo): 16 aulas, uma de duas em duas semanas.
 * Cada aula vive na sua pasta (`aula-NN-.../modulo.ts` + `modulo.html`).
 */
export const quintoAno: CoursePath = {
  courseId: "quinto-ano",
  modules: [aula1, aula2, aula3, aula4, aula5, aula6, aula7, aula8, aula9, aula10, aula11, aula12, aula13, aula14, aula15, aula16],
};
