/**
 * `useAchievements` (Fase 9): avalia as medalhas sempre que o progresso, o
 * perfil ou o registo de simuladores mudam (sem recarregar a página),
 * persiste novos desbloqueios em `contacomigo:achievements` e devolve a
 * lista, o resumo e os desbloqueios novos (para o `UnlockToast`).
 *
 * É fornecido através de `AchievementsProvider` (montado uma única vez, no
 * topo da aplicação) para que:
 * - a avaliação/persistência corra num só lugar (nunca duplicada);
 * - o toast de desbloqueio apareça em qualquer página (é renderizado pelo
 *   Layout) e sobreviva à navegação interna;
 * - as páginas Conquistas e Conta leiam o mesmo estado.
 *
 * Regras de comportamento implementadas aqui:
 * - Uma medalha desbloqueada nunca se perde por si só: a reavaliação só
 *   ADICIONA desbloqueios (mesmo que o progresso seja reiniciado ou
 *   importado); só "Apagar todos os dados" (prefixo `contacomigo:`) as
 *   remove.
 * - Medalhas já merecidas ao abrir a plataforma pela primeira vez após esta
 *   fase (ex.: percursos já concluídos) são desbloqueadas retroativamente
 *   e notificadas numa única toast agrupada.
 * - A data de conclusão de um percurso sem timestamps nos módulos (dados
 *   antigos) é guardada no momento em que a aplicação o vê concluído
 *   (`contacomigo:path-completions`), sem alterar o modelo de progresso.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { AchievementContext, AchievementDefinition, UnlockedAchievement } from "../types";
import { achievementDefinitions } from "../data/achievements";
import { useProfile } from "./useProfile";
import { useAllProgress } from "./useGlobalProgress";
import { courses } from "../data/courses";
import { coursePaths } from "../data/coursePaths";
import { summarizeGlobal } from "../utils/progressSummary";
import {
  buildAchievementContext,
  evaluateAchievements,
  getLatestModuleCompletedAt,
  getVisibleAchievements,
} from "../utils/achievements";
import { ACTIVITY_DAYS_CHANGED_EVENT, readActivityDays } from "../utils/activityDays";
import {
  ACHIEVEMENTS_CHANGED_EVENT,
  PATH_COMPLETIONS_CHANGED_EVENT,
  detectAchievementsStorageIssue,
  readPathCompletionDates,
  readUnlockedAchievements,
  writePathCompletionDates,
  writeUnlockedAchievements,
} from "../utils/achievementsStorage";
import { TOOLS_USED_CHANGED_EVENT, readToolsUsed } from "../utils/toolsUsed";

export type UseAchievementsResult = {
  /** Todas as medalhas que existem. */
  definitions: AchievementDefinition[];
  /** As que interessam a esta pessoa (ver `getVisibleAchievements`): os totais são sobre estas. */
  visibleDefinitions: AchievementDefinition[];
  /** Contagens atuais, para mostrar o que falta em cada medalha. */
  context: AchievementContext;
  unlocked: UnlockedAchievement[];
  unlockedMap: Record<string, UnlockedAchievement>;
  unlockedCount: number;
  totalAchievements: number;
  /** Ids dos simuladores já utilizados (para cartões/estatísticas futuras). */
  toolsUsed: string[];
  /** Datas de conclusão por percurso, quando ausentes dos módulos. */
  pathCompletionDates: Record<string, string>;
  /** Verdadeiro se o localStorage estiver indisponível ou corrompido (aviso na UI). */
  storageUnavailable: boolean;
  /** Medalhas do desbloqueio atual (agrupado), para o `UnlockToast` mostrar. */
  toastAchievements: UnlockedAchievement[];
  dismissToast: () => void;
};

const AchievementsContext = createContext<UseAchievementsResult | null>(null);

export function AchievementsProvider({ children }: { children: ReactNode }) {
  const { profile } = useProfile();
  const progressByPathId = useAllProgress();
  // Resumo global calculado a partir do MESMO progresso lido acima (em vez de
  // chamar `useGlobalProgress`, que voltaria a ler tudo do localStorage).
  const preferredPathId = profile?.preferredPathId ?? null;
  const globalProgress = useMemo(
    () => summarizeGlobal(courses, coursePaths, progressByPathId, preferredPathId),
    [progressByPathId, preferredPathId],
  );

  const [toolsUsed, setToolsUsed] = useState<string[]>(() => readToolsUsed());
  const [activityDays, setActivityDays] = useState<string[]>(() => readActivityDays());
  const [unlocked, setUnlocked] = useState<UnlockedAchievement[]>(() => readUnlockedAchievements());
  const [pathCompletionDates, setPathCompletionDates] = useState<Record<string, string>>(() =>
    readPathCompletionDates(),
  );
  const [storageUnavailable, setStorageUnavailable] = useState<boolean>(() => detectAchievementsStorageIssue());
  const [toastAchievements, setToastAchievements] = useState<UnlockedAchievement[]>([]);

  const context = useMemo(
    () =>
      buildAchievementContext({
        profile,
        progress: globalProgress,
        progressByPathId,
        toolsUsed,
        activityDays,
        now: new Date(),
      }),
    [profile, globalProgress, progressByPathId, toolsUsed, activityDays],
  );

  // Espelhos em ref: permitem ao efeito de avaliação ler o estado atual sem
  // entrar nas dependências (a avaliação corre quando mudam os DADOS, não
  // quando a própria lista de desbloqueios muda).
  const unlockedRef = useRef(unlocked);
  const pathCompletionDatesRef = useRef(pathCompletionDates);

  // Mantém-se sincronizado quando as medalhas/datas/simuladores mudam noutro
  // lado da aplicação (importação, eliminação de dados, uso de simulador)
  // ou noutro separador do navegador.
  useEffect(() => {
    const syncAchievements = (): void => {
      const next = readUnlockedAchievements();
      unlockedRef.current = next;
      setUnlocked(next);
      setStorageUnavailable(detectAchievementsStorageIssue());
      // Se os dados mudaram de dono, o aviso das medalhas da outra pessoa sai.
      setToastAchievements((current) =>
        current.every((entry) => next.some((other) => other.id === entry.id)) ? current : [],
      );
    };
    const syncDates = (): void => {
      const next = readPathCompletionDates();
      pathCompletionDatesRef.current = next;
      setPathCompletionDates(next);
    };
    const syncTools = (): void => setToolsUsed(readToolsUsed());
    const syncDays = (): void => setActivityDays(readActivityDays());
    window.addEventListener(ACHIEVEMENTS_CHANGED_EVENT, syncAchievements);
    window.addEventListener(PATH_COMPLETIONS_CHANGED_EVENT, syncDates);
    window.addEventListener(TOOLS_USED_CHANGED_EVENT, syncTools);
    window.addEventListener(ACTIVITY_DAYS_CHANGED_EVENT, syncDays);
    window.addEventListener("storage", syncAchievements);
    window.addEventListener("storage", syncTools);
    window.addEventListener("storage", syncDays);
    return () => {
      window.removeEventListener(ACHIEVEMENTS_CHANGED_EVENT, syncAchievements);
      window.removeEventListener(PATH_COMPLETIONS_CHANGED_EVENT, syncDates);
      window.removeEventListener(TOOLS_USED_CHANGED_EVENT, syncTools);
      window.removeEventListener(ACTIVITY_DAYS_CHANGED_EVENT, syncDays);
      window.removeEventListener("storage", syncAchievements);
      window.removeEventListener("storage", syncTools);
      window.removeEventListener("storage", syncDays);
    };
  }, []);

  // Avaliação: corre sempre que o progresso, o perfil ou os simuladores
  // usados mudam. Adiciona novos desbloqueios (nunca remove), persiste-os,
  // guarda datas de conclusão em falta e agrupa as notícias numa só toast.
  useEffect(() => {
    const satisfiedIds = evaluateAchievements(context);
    const knownIds = new Set(unlockedRef.current.map((entry) => entry.id));
    const newIds = satisfiedIds.filter((id) => !knownIds.has(id));

    const nowIso = new Date().toISOString();
    let nextDates = pathCompletionDatesRef.current;

    // Datas de conclusão em falta (módulos sem `completedAt`, ex.: dados
    // antigos importados): guarda o momento em que a aplicação vê o
    // percurso concluído — uma vez por percurso, nunca substitui timestamps
    // reais dos módulos.
    let datesChanged = false;
    for (const pathSummary of globalProgress.paths) {
      if (pathSummary.status !== "completed") continue;
      if (getLatestModuleCompletedAt(progressByPathId, pathSummary.pathId) !== null) continue;
      if (nextDates[pathSummary.pathId] !== undefined) continue;
      nextDates = { ...nextDates, [pathSummary.pathId]: nowIso };
      datesChanged = true;
    }
    if (datesChanged) {
      pathCompletionDatesRef.current = nextDates;
      setPathCompletionDates(nextDates);
      writePathCompletionDates(nextDates);
    }

    if (newIds.length === 0) return;

    const additions = newIds.map((id) => ({ id, unlockedAt: nowIso }));
    const nextUnlocked = [...unlockedRef.current, ...additions];
    unlockedRef.current = nextUnlocked;
    setUnlocked(nextUnlocked);
    writeUnlockedAchievements(nextUnlocked);
    // Uma única toast, mesmo quando várias medalhas se desbloqueiam em
    // simultâneo (incluindo o desbloqueio retroativo na primeira visita).
    setToastAchievements(additions);
  }, [context, globalProgress, progressByPathId]);

  const dismissToast = useCallback((): void => setToastAchievements([]), []);

  const value = useMemo<UseAchievementsResult>(() => {
    const unlockedMap: Record<string, UnlockedAchievement> = {};
    for (const entry of unlocked) unlockedMap[entry.id] = entry;
    const visibleDefinitions = getVisibleAchievements(
      achievementDefinitions,
      new Set(Object.keys(unlockedMap)),
      preferredPathId,
    );
    return {
      definitions: achievementDefinitions,
      visibleDefinitions,
      context,
      unlocked,
      unlockedMap,
      unlockedCount: visibleDefinitions.filter((definition) => unlockedMap[definition.id] !== undefined).length,
      totalAchievements: visibleDefinitions.length,
      toolsUsed,
      pathCompletionDates,
      storageUnavailable,
      toastAchievements,
      dismissToast,
    };
  }, [unlocked, context, preferredPathId, toolsUsed, pathCompletionDates, storageUnavailable, toastAchievements, dismissToast]);

  return <AchievementsContext.Provider value={value}>{children}</AchievementsContext.Provider>;
}

/** Acesso ao estado de conquistas (dentro de `AchievementsProvider`). */
// oxlint-disable-next-line react/only-export-components -- hook e provider são a mesma unidade (contexto); separá-los duplicaria o tipo só para o fast-refresh.
export function useAchievements(): UseAchievementsResult {
  const context = useContext(AchievementsContext);
  if (context === null) {
    throw new Error("useAchievements tem de ser usado dentro de AchievementsProvider.");
  }
  return context;
}
