/**
 * Mapa entre o `id` de um `Course` (dados) e o "slug" usado nos endereços
 * das páginas de percurso (ex.: /percursos/1-ciclo).
 * Só é preciso ter entrada aqui para percursos que já têm conteúdo (Fase 2+).
 */
export const COURSE_ROUTE_SLUGS: Record<string, string> = {
  "terceiro-ano": "3-ano",
  "quarto-ano": "4-ano",
  "quinto-ano": "5-ano",
  "sexto-ano": "6-ano",
  "setimo-ano": "7-ano",
  "oitavo-ano": "8-ano",
  "nono-ano": "9-ano",
  "decimo-ano": "10-ano",
  "decimo-primeiro-ano": "11-ano",
  "decimo-segundo-ano": "12-ano",
  "primeiro-ciclo": "1-ciclo",
  "segundo-ciclo": "2-ciclo",
  "terceiro-ciclo": "3-ciclo",
  "ensino-secundario": "secundario",
  adultos: "adultos",
};

/** Devolve o `courseId` correspondente a um slug de endereço, se existir. */
export function getCourseIdFromSlug(slug: string): string | undefined {
  return Object.entries(COURSE_ROUTE_SLUGS).find(([, value]) => value === slug)?.[0];
}

/** Devolve o slug de endereço de um percurso, se já tiver conteúdo. */
export function getCourseSlug(courseId: string): string | undefined {
  return COURSE_ROUTE_SLUGS[courseId];
}
