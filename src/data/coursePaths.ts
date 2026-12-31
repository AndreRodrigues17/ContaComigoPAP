import type { CoursePath } from "../types";
import { terceiroAno } from "./percursos/3-ano/curso";
import { quartoAno } from "./percursos/4-ano/curso";
import { quintoAno } from "./percursos/5-ano/curso";
import { sextoAno } from "./percursos/6-ano/curso";
import { setimoAno } from "./percursos/7-ano/curso";
import { oitavoAno } from "./percursos/8-ano/curso";
import { nonoAno } from "./percursos/9-ano/curso";
import { decimoAno } from "./percursos/10-ano/curso";
import { decimoPrimeiroAno } from "./percursos/11-ano/curso";
import { decimoSegundoAno } from "./percursos/12-ano/curso";
import { adultos } from "./percursos/adultos/curso";

/**
 * Lista de percursos com conteúdo educativo disponível.
 * Cada percurso vive em `src/data/percursos/<slug>/`, com uma pasta por
 * módulo (texto em `modulo.html`, atividades/perguntas em `modulo.ts`).
 */
export const coursePaths: CoursePath[] = [
  terceiroAno,
  quartoAno,
  quintoAno,
  sextoAno,
  setimoAno,
  oitavoAno,
  nonoAno,
  decimoAno,
  decimoPrimeiroAno,
  decimoSegundoAno,
  adultos,
];

/** Devolve o percurso completo (módulos) associado a um `Course`, se existir. */
export function getCoursePath(courseId: string): CoursePath | undefined {
  return coursePaths.find((path) => path.courseId === courseId);
}

/**
 * Total de aulas de um percurso, para metas, barras de progresso e "Aula N de M".
 * Num percurso por níveis conta as aulas planeadas (escritas ou não); nos outros,
 * as aulas que existem.
 */
export function getPathTotal(path: CoursePath): number {
  if (path.levels === undefined) return path.modules.length;
  return path.levels.reduce(
    (sum, level) => sum + level.blocks.reduce((blockSum, block) => blockSum + block.lessons.length, 0),
    0,
  );
}

/** Devolve um módulo específico dentro de um percurso, se existir. */
export function getModule(courseId: string, moduleId: string) {
  const path = getCoursePath(courseId);
  return path?.modules.find((moduleItem) => moduleItem.id === moduleId);
}
