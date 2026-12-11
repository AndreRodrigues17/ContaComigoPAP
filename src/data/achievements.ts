/**
 * Definições das medalhas/conquistas do ContaComigo (Fase 9).
 *
 * Só os TEXTOS e as REGRAS (funções puras) vivem aqui — a avaliação corre
 * em `src/utils/achievements.ts` e a persistência em
 * `src/utils/achievementsStorage.ts`. Nenhuma condição consulta
 * localStorage diretamente: recebem `AchievementContext` com os dados reais
 * já lidos, pelo que são fáceis de testar e sem efeitos secundários.
 *
 * Os totais que dependem do número de percursos, módulos ou simuladores
 * são sempre calculados a partir dos dados (`coursePaths`, `courses`,
 * `tools`) — nunca escritos à mão.
 */
import type { AchievementCategory, AchievementContext, AchievementDefinition } from "../types";
import { courses } from "./courses";
import { coursePaths } from "./coursePaths";
import { tools } from "./tools";

/** Rótulo visível de cada categoria, na ordem em que os grupos aparecem. */
export const ACHIEVEMENT_CATEGORY_LABELS: Record<AchievementCategory, string> = {
  "first-steps": "Primeiros passos",
  paths: "Percursos",
  learning: "Aprendizagem",
  tools: "Simuladores",
};

/** Ordem de apresentação das categorias na página Conquistas. */
export const ACHIEVEMENT_CATEGORY_ORDER: AchievementCategory[] = ["first-steps", "paths", "learning", "tools"];

function courseTitleById(courseId: string): string {
  return courses.find((course) => course.id === courseId)?.title ?? courseId;
}

/** Verdadeiro quando alguma pergunta, em qualquer percurso, foi respondida corretamente. */
function hasAnyCorrectAnswer(ctx: AchievementContext): boolean {
  return Object.values(ctx.progressByPathId).some((courseProgress) =>
    Object.values(courseProgress.modules).some((moduleProgress) =>
      Object.values(moduleProgress.questionsCorrect).some((correct) => correct === true),
    ),
  );
}

/**
 * As medalhas do ContaComigo (Fase 9). Uma medalha é reconhecimento de um
 * marco real — nunca dá XP, níveis, pontos ou moedas (isto não faz parte do
 * projeto), nem compara utilizadores.
 */
function buildAchievementDefinitions(): AchievementDefinition[] {
  const definitions: AchievementDefinition[] = [
    {
      id: "perfil-criado",
      title: "Perfil criado",
      description: "Criaste o teu perfil local no ContaComigo.",
      condition: "Cria o teu perfil na página Conta.",
      category: "first-steps",
      icon: "user",
      isUnlocked: (ctx) => ctx.profile !== null && ctx.profile.name.trim() !== "",
    },
    {
      id: "percurso-preferido",
      title: "Rumo escolhido",
      description: "Escolheste o teu percurso preferido no perfil.",
      condition: "Escolhe um percurso preferido na página Conta.",
      category: "first-steps",
      icon: "compass",
      isUnlocked: (ctx) => ctx.profile?.preferredPathId !== null && ctx.profile?.preferredPathId !== undefined,
    },
    {
      id: "primeiro-modulo-iniciado",
      title: "Primeiro passo",
      description: "Começaste o teu primeiro módulo.",
      condition: "Começa qualquer módulo de qualquer percurso.",
      category: "first-steps",
      icon: "footsteps",
      // `startedModules` conta só módulos em curso (não concluídos), pelo
      // que "começar" inclui também quem já concluiu módulos.
      isUnlocked: (ctx) => ctx.progress.paths.some((path) => path.startedModules > 0 || path.completedModules > 0),
    },
    {
      id: "primeiro-modulo-concluido",
      title: "Módulo concluído",
      description: "Concluíste o teu primeiro módulo.",
      condition: "Conclui qualquer módulo de qualquer percurso.",
      category: "first-steps",
      icon: "flag",
      isUnlocked: (ctx) => ctx.progress.completedModules >= 1,
    },
  ];

  // Uma medalha por percurso concluído — gerada a partir dos dados, para
  // que novos percursos criem automaticamente as suas medalhas.
  for (const coursePath of coursePaths) {
    const pathId = coursePath.courseId;
    definitions.push({
      id: `percurso-concluido-${pathId}`,
      title: `Percurso concluído: ${courseTitleById(pathId)}`,
      description: `Concluíste todos os módulos do percurso ${courseTitleById(pathId)}.`,
      condition: `Conclui os módulos do percurso ${courseTitleById(pathId)}.`,
      category: "paths",
      icon: "medal",
      isUnlocked: (ctx) => ctx.progress.paths.find((path) => path.pathId === pathId)?.status === "completed",
    });
  }

  definitions.push(
    {
      id: "todos-percursos",
      title: "Todos os percursos",
      description: "Concluíste todos os percursos disponíveis no ContaComigo.",
      condition: "Conclui todos os percursos disponíveis.",
      category: "paths",
      icon: "trophy",
      isUnlocked: (ctx) =>
        ctx.progress.paths.length > 0 && ctx.progress.paths.every((path) => path.status === "completed"),
    },
    {
      id: "cinco-modulos",
      title: "5 módulos concluídos",
      description: "Já concluíste 5 módulos — o ritmo está a pegar.",
      condition: "Conclui 5 módulos (em qualquer percurso).",
      category: "learning",
      icon: "book",
      isUnlocked: (ctx) => ctx.progress.completedModules >= 5,
    },
    {
      id: "quinze-modulos",
      title: "15 módulos concluídos",
      description: "Metade caminhada: já concluíste 15 módulos.",
      condition: "Conclui 15 módulos (em qualquer percurso).",
      category: "learning",
      icon: "star",
      isUnlocked: (ctx) => ctx.progress.completedModules >= 15,
    },
    {
      id: "primeira-resposta-correta",
      title: "Primeira resposta certa",
      description: "Respondeste corretamente à tua primeira pergunta.",
      condition: "Responde corretamente a uma pergunta de qualquer módulo.",
      category: "learning",
      icon: "check",
      isUnlocked: (ctx) => hasAnyCorrectAnswer(ctx),
    },
    {
      id: "explorador-percursos",
      title: "Explorador",
      description: "Começaste módulos em todos os percursos disponíveis.",
      condition: "Começa pelo menos um módulo em cada percurso.",
      category: "learning",
      icon: "map",
      isUnlocked: (ctx) =>
        ctx.progress.paths.length > 0 && ctx.progress.paths.every((path) => path.startedModules > 0),
    },
    {
      id: "primeiro-simulador",
      title: "Primeiro simulador",
      description: "Experimentaste um simulador pela primeira vez.",
      condition: "Abre e utiliza qualquer simulador na página Ferramentas.",
      category: "tools",
      icon: "calculator",
      isUnlocked: (ctx) => ctx.toolsUsed.length >= 1,
    },
    {
      id: "todos-simuladores",
      title: "Todos os simuladores",
      description: "Já experimentaste todos os simuladores do ContaComigo.",
      condition: `Experimenta os ${tools.length} simuladores disponíveis.`,
      category: "tools",
      icon: "puzzle",
      isUnlocked: (ctx) => tools.length > 0 && ctx.toolsUsed.length >= tools.length,
    },
  );

  return definitions;
}

/** Lista completa de medalhas (avaliadas por `evaluateAchievements`). */
export const achievementDefinitions: AchievementDefinition[] = buildAchievementDefinitions();
