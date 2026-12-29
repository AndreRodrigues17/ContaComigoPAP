import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CourseProgress, Module, ModuleProgress, ModuleStatus } from "../types";
import {
  PROGRESS_CHANGED_EVENT,
  createEmptyCourseProgress,
  createEmptyModuleProgress,
  readCourseProgress,
  writeCourseProgress,
} from "../utils/progressStorage";
import { recordActivityToday } from "../utils/activityDays";
import { markPathReset } from "../utils/syncState";

/**
 * Erros de uma pergunta depois de mais uma resposta. Devolve `undefined`
 * quando não se sabe se houve erros antes (progresso antigo, sem registo).
 */
function nextErrorCount(current: ModuleProgress, questionId: string, correct: boolean): number | undefined {
  let previous = current.questionErrors?.[questionId];
  if (previous === undefined) {
    const oldAnswer = current.questionsCorrect[questionId];
    if (oldAnswer === true) return undefined;
    previous = oldAnswer === false ? 1 : 0;
  }
  return correct ? previous : previous + 1;
}

export type UseProgressResult = {
  progress: CourseProgress;
  /** Regista se uma pergunta foi respondida corretamente (substitui o valor anterior). */
  markQuestionAnswered: (moduleId: string, questionId: string, correct: boolean) => void;
  /** Marca uma atividade como concluída (ou não). */
  markActivityCompleted: (moduleId: string, activityId: string, done: boolean) => void;
  /** Marca o módulo como concluído (só deve ser chamado quando tudo estiver feito). */
  completeModule: (moduleId: string) => void;
  /** Apaga todo o progresso do percurso (com confirmação feita fora do hook). */
  resetProgress: () => void;
  /** Estado atual de um módulo, para mostrar nos cartões. */
  getModuleStatus: (moduleId: string) => ModuleStatus;
  /** Verifica se todas as atividades e perguntas de um módulo já foram concluídas. */
  isModuleReadyToComplete: (module: Module) => boolean;
  /** Lista textual do que falta fazer para poder concluir o módulo. */
  getMissingSteps: (module: Module) => string[];
  /** Progresso do módulo (dados brutos), útil para as páginas de módulo. */
  getModuleProgress: (moduleId: string) => ModuleProgress;
};

/**
 * Hook central de progresso de um percurso.
 * Lê/escreve em localStorage (com fallback em memória se indisponível)
 * e concentra a lógica de estado dos módulos (por começar / em curso / concluído).
 *
 * A leitura/escrita em si vive em `utils/progressStorage.ts` (Fase 8),
 * partilhada com `useGlobalProgress`, para não duplicar a lógica de
 * validação defensiva nem a chave de armazenamento.
 */
export function useProgress(courseId: string): UseProgressResult {
  const [progress, setProgress] = useState<CourseProgress>(() => readCourseProgress(courseId));
  // Espelho do estado atual: permite ao `updateModule` calcular o próximo
  // estado e escrevê-lo FORA do updater do `setProgress` — funções de
  // atualização têm de ser puras (o React pode executá-las durante o
  // render, e um evento ali dentro disparava avisos "Cannot update a
  // component while rendering" nos ouvintes do evento de progresso).
  const progressRef = useRef<CourseProgress>(progress);

  // Mantém-se sincronizado quando o progresso deste percurso é alterado
  // noutro lado da aplicação (ex.: reiniciado a partir da página Conta).
  useEffect(() => {
    const handleChange = (): void => {
      const next = readCourseProgress(courseId);
      progressRef.current = next;
      setProgress(next);
    };
    window.addEventListener(PROGRESS_CHANGED_EVENT, handleChange);
    window.addEventListener("storage", handleChange);
    return () => {
      window.removeEventListener(PROGRESS_CHANGED_EVENT, handleChange);
      window.removeEventListener("storage", handleChange);
    };
  }, [courseId]);

  const persist = useCallback(
    (next: CourseProgress) => {
      progressRef.current = next;
      setProgress(next);
      writeCourseProgress(courseId, next);
    },
    [courseId],
  );

  const updateModule = useCallback(
    (moduleId: string, updater: (current: ModuleProgress) => ModuleProgress) => {
      const current = progressRef.current;
      const currentModule = current.modules[moduleId] ?? createEmptyModuleProgress(moduleId);
      const nextModule = updater(currentModule);
      const next: CourseProgress = {
        ...current,
        modules: { ...current.modules, [moduleId]: nextModule },
      };
      persist(next);
      recordActivityToday();
    },
    [persist],
  );

  const markQuestionAnswered = useCallback(
    (moduleId: string, questionId: string, correct: boolean) => {
      updateModule(moduleId, (current) => {
        const errors = nextErrorCount(current, questionId, correct);
        return {
          ...current,
          questionsCorrect: { ...current.questionsCorrect, [questionId]: correct },
          questionErrors:
            errors === undefined ? current.questionErrors : { ...current.questionErrors, [questionId]: errors },
        };
      });
    },
    [updateModule],
  );

  const markActivityCompleted = useCallback(
    (moduleId: string, activityId: string, done: boolean) => {
      updateModule(moduleId, (current) => ({
        ...current,
        activitiesCompleted: { ...current.activitiesCompleted, [activityId]: done },
      }));
    },
    [updateModule],
  );

  const completeModule = useCallback(
    (moduleId: string) => {
      updateModule(moduleId, (current) => ({
        ...current,
        completed: true,
        completedAt: new Date().toISOString(),
      }));
    },
    [updateModule],
  );

  const resetProgress = useCallback(() => {
    markPathReset(courseId);
    persist(createEmptyCourseProgress(courseId));
  }, [courseId, persist]);

  const getModuleProgress = useCallback(
    (moduleId: string): ModuleProgress => progress.modules[moduleId] ?? createEmptyModuleProgress(moduleId),
    [progress],
  );

  const getModuleStatus = useCallback(
    (moduleId: string): ModuleStatus => {
      const moduleProgress = getModuleProgress(moduleId);
      if (moduleProgress.completed) return "completed";
      const hasAnyData =
        Object.keys(moduleProgress.activitiesCompleted).length > 0 ||
        Object.keys(moduleProgress.questionsCorrect).length > 0;
      return hasAnyData ? "in-progress" : "not-started";
    },
    [getModuleProgress],
  );

  const getMissingSteps = useCallback(
    (module: Module): string[] => {
      const moduleProgress = getModuleProgress(module.id);
      const missing: string[] = [];
      let pendingActivities = 0;
      let pendingQuestions = 0;

      for (const lesson of module.lessons) {
        for (const activity of lesson.activities) {
          if (moduleProgress.activitiesCompleted[activity.id] !== true) pendingActivities += 1;
        }
        for (const question of lesson.questions) {
          if (moduleProgress.questionsCorrect[question.id] !== true) pendingQuestions += 1;
        }
      }

      if (pendingActivities > 0) {
        missing.push(
          pendingActivities === 1
            ? "Falta terminares 1 atividade"
            : `Falta terminares ${pendingActivities} atividades`,
        );
      }
      if (pendingQuestions > 0) {
        missing.push(
          pendingQuestions === 1
            ? "Falta acertares em 1 pergunta"
            : `Falta acertares em ${pendingQuestions} perguntas`,
        );
      }
      return missing;
    },
    [getModuleProgress],
  );

  const isModuleReadyToComplete = useCallback(
    (module: Module): boolean => getMissingSteps(module).length === 0,
    [getMissingSteps],
  );

  return useMemo(
    () => ({
      progress,
      markQuestionAnswered,
      markActivityCompleted,
      completeModule,
      resetProgress,
      getModuleStatus,
      isModuleReadyToComplete,
      getMissingSteps,
      getModuleProgress,
    }),
    [
      progress,
      markQuestionAnswered,
      markActivityCompleted,
      completeModule,
      resetProgress,
      getModuleStatus,
      isModuleReadyToComplete,
      getMissingSteps,
      getModuleProgress,
    ],
  );
}
