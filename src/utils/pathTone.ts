import { pathGroups } from "../data/pathGroups";

/**
 * Cor de um percurso, de 1 (1.º Ciclo) a 5 (Adultos), para usar em
 * `data-tone`. Um ano escolar (ex.: "terceiro-ano") tem a cor do seu ciclo.
 * As cores vêm do dinheiro verdadeiro (ver `--tone-*` em `variables.css`).
 */
export function getPathTone(courseId: string): number | undefined {
  return pathGroups.find(
    (group) => group.id === courseId || group.schoolYears?.some((year) => year.courseId === courseId) === true,
  )?.order;
}
