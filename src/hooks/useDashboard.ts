import { useMemo } from "react";
import type { DashboardData } from "../types";
import { courses } from "../data/courses";
import { coursePaths } from "../data/coursePaths";
import { tools } from "../data/tools";
import { useProfile } from "./useProfile";
import { useAllProgress, useGlobalProgress } from "./useGlobalProgress";
import { useAchievements } from "./useAchievements";
import {
  buildDashboardSummary,
  buildNextSteps,
  buildRecentActivity,
  buildToolsStatus,
  findNextAchievement,
  getCurrentPathId,
} from "../utils/dashboard";
import type { RecentActivityItem } from "../types";

/**
 * `useDashboard` (Fase 10): junta os hooks existentes (`useProfile`,
 * `useAllProgress`/`useGlobalProgress`, `useAchievements`) e calcula o
 * `DashboardData` com as funções puras de `src/utils/dashboard.ts`.
 * Atualiza-se sozinho quando o progresso, o perfil, as medalhas ou os
 * simuladores usados mudam — todos os hooks de base já se sincronizam por
 * eventos, sem recarregar a página.
 */
export function useDashboard(): {
  data: DashboardData;
  profile: ReturnType<typeof useProfile>["profile"];
  storageUnavailable: boolean;
  allDone: boolean;
  currentPathId: string | null;
  recentActivity: RecentActivityItem[];
  progressByPathId: ReturnType<typeof useAllProgress>;
  globalProgress: ReturnType<typeof useGlobalProgress>;
} {
  const { profile, storageUnavailable: profileStorageIssue } = useProfile();
  const progressByPathId = useAllProgress();
  const globalProgress = useGlobalProgress(profile?.preferredPathId ?? null);
  const { definitions, unlocked, unlockedCount, totalAchievements, toolsUsed, storageUnavailable: achievementsStorageIssue } =
    useAchievements();

  return useMemo(() => {
    const orderedCourseIds = [...courses].sort((a, b) => a.order - b.order).map((course) => course.id);
    const summary = buildDashboardSummary(
      globalProgress,
      unlockedCount,
      totalAchievements,
      toolsUsed.length,
      tools.length,
    );
    const currentPathId = getCurrentPathId(progressByPathId, profile?.preferredPathId ?? null, globalProgress.paths, orderedCourseIds);
    const nextSteps = buildNextSteps({
      profile,
      progress: globalProgress,
      continueTarget: globalProgress.continueTarget,
      currentPathId,
      progressByPathId,
      tools,
      toolsUsed,
      courses,
      coursePaths,
    });
    const recentAchievements = [...unlocked].sort((a, b) => (a.unlockedAt < b.unlockedAt ? 1 : -1)).slice(0, 3);
    const nextAchievement = findNextAchievement(
      { profile, progress: globalProgress, progressByPathId, toolsUsed },
      definitions,
      new Set(unlocked.map((entry) => entry.id)),
      tools.length,
    );
    const toolsStatus = buildToolsStatus(tools, toolsUsed);
    const recentActivity = buildRecentActivity(courses, coursePaths, progressByPathId, unlocked, definitions);
    const data: DashboardData = {
      summary,
      currentPathId,
      continueTarget: globalProgress.continueTarget,
      recentAchievements,
      nextAchievement,
      nextSteps,
      toolsStatus,
    };
    return {
      data,
      profile,
      storageUnavailable: profileStorageIssue || achievementsStorageIssue,
      allDone: summary.modules.total > 0 && summary.modules.completed === summary.modules.total,
      currentPathId,
      recentActivity,
      progressByPathId,
      globalProgress,
    };
  }, [profile, profileStorageIssue, progressByPathId, globalProgress, unlocked, unlockedCount, totalAchievements, toolsUsed, definitions, achievementsStorageIssue]);
}
