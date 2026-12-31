import type { CoursePath } from "../../../types";
import { plano } from "./plano";

/**
 * Percurso de Adultos: 138 aulas em 5 níveis (`plano.ts`). As aulas novas,
 * criadas com `criarAula`/`criarTeste`, juntam-se em `modules`, pela ordem
 * do plano. As aulas que ainda não estão escritas aparecem como "Em breve".
 */
export const adultos: CoursePath = {
  courseId: "adultos",
  modules: [],
  levels: plano,
};
