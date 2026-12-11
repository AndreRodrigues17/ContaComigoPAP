import { useEffect, useMemo, useState } from "react";
import type { CourseProgress, GlobalProgressSummary } from "../types";
import { courses } from "../data/courses";
import { coursePaths } from "../data/coursePaths";
import { PROGRESS_CHANGED_EVENT, readCourseProgress } from "../utils/progressStorage";
import { summarizeGlobal } from "../utils/progressSummary";

function readAllProgress(): Record<string, CourseProgress> {
  const result: Record<string, CourseProgress> = {};
  for (const coursePath of coursePaths) {
    result[coursePath.courseId] = readCourseProgress(coursePath.courseId);
  }
  return result;
}

/**
 * Lê o progresso de todos os percursos (reutilizando o mesmo mecanismo de
 * leitura de `useProgress`, via `utils/progressStorage.ts`), atualizando-se
 * sempre que qualquer percurso muda (conclusão de módulo, reinício, etc.),
 * mesmo dentro do mesmo separador do navegador. Usado por
 * `useGlobalProgress` e pela lista de módulos concluídos da página Conta.
 */
export function useAllProgress(): Record<string, CourseProgress> {
  const [progressByPathId, setProgressByPathId] = useState<Record<string, CourseProgress>>(() => readAllProgress());

  useEffect(() => {
    const handleChange = (): void => setProgressByPathId(readAllProgress());
    window.addEventListener(PROGRESS_CHANGED_EVENT, handleChange);
    window.addEventListener("storage", handleChange);
    return () => {
      window.removeEventListener(PROGRESS_CHANGED_EVENT, handleChange);
      window.removeEventListener("storage", handleChange);
    };
  }, []);

  return progressByPathId;
}

/**
 * Devolve um `GlobalProgressSummary` (Fase 8), sempre calculado a partir
 * dos dados reais dos percursos — nunca com totais escritos à mão.
 */
export function useGlobalProgress(preferredPathId: string | null): GlobalProgressSummary {
  const progressByPathId = useAllProgress();

  return useMemo(
    () => summarizeGlobal(courses, coursePaths, progressByPathId, preferredPathId),
    [progressByPathId, preferredPathId],
  );
}
