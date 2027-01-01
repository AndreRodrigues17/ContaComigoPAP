import type { CoursePath } from "../../../types";
import { aula1 } from "./nivel-1/aula-001-o-teu-ponto-de-partida/modulo";
import { aula2 } from "./nivel-1/aula-002-o-dinheiro-que-entra/modulo";
import { aula3 } from "./nivel-1/aula-003-o-dinheiro-que-sai/modulo";
import { aula4 } from "./nivel-1/aula-004-preciso-ou-quero/modulo";
import { plano } from "./plano";

/**
 * Percurso de Adultos: 138 aulas em 5 níveis (`plano.ts`). As aulas novas,
 * criadas com `criarAula`/`criarTeste`, juntam-se em `modules`, pela ordem
 * do plano. As aulas que ainda não estão escritas aparecem como "Em breve".
 */
export const adultos: CoursePath = {
  courseId: "adultos",
  modules: [aula1, aula2, aula3, aula4],
  levels: plano,
};
