import type { CoursePath } from "../types";
import { primeiroCiclo } from "./percursos/1-ciclo/curso";
import { segundoCiclo } from "./percursos/2-ciclo/curso";
import { terceiroCiclo } from "./percursos/3-ciclo/curso";
import { ensinoSecundario } from "./percursos/secundario/curso";
import { adultos } from "./percursos/adultos/curso";

/**
 * Lista de percursos com conteúdo educativo disponível.
 * Cada percurso vive em `src/data/percursos/<slug>/`, com uma pasta por
 * módulo (texto em `modulo.html`, atividades/perguntas em `modulo.ts`).
 */
export const coursePaths: CoursePath[] = [primeiroCiclo, segundoCiclo, terceiroCiclo, ensinoSecundario, adultos];

/** Devolve o percurso completo (módulos) associado a um `Course`, se existir. */
export function getCoursePath(courseId: string): CoursePath | undefined {
  return coursePaths.find((path) => path.courseId === courseId);
}

/** Devolve um módulo específico dentro de um percurso, se existir. */
export function getModule(courseId: string, moduleId: string) {
  const path = getCoursePath(courseId);
  return path?.modules.find((moduleItem) => moduleItem.id === moduleId);
}
