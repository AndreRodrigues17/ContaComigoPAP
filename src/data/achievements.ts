/**
 * Definições das medalhas do ContaComigo.
 *
 * Só os TEXTOS e as REGRAS (funções puras) vivem aqui: a avaliação corre em
 * `src/utils/achievements.ts` e a persistência em
 * `src/utils/achievementsStorage.ts`. Cada regra é uma contagem (`count`) e
 * uma meta (`target`), o que também permite mostrar "3 de 8 aulas".
 *
 * Há 6 medalhas por percurso, criadas a partir dos dados, e as gerais, iguais
 * para todos. Uma medalha nunca dá pontos nem compara utilizadores.
 *
 * Os `id` ficam guardados no navegador de quem já ganhou a medalha: não se
 * mudam, mesmo que o texto mude.
 */
import type {
  AchievementCategory,
  AchievementContext,
  AchievementDefinition,
  AchievementDifficulty,
  CoursePath,
} from "../types";
import { courses } from "./courses";
import { coursePaths, getPathTotal } from "./coursePaths";
import { tools } from "./tools";

/** Título de cada grupo de medalhas gerais, na ordem em que aparecem na página. */
export const GENERAL_CATEGORIES: Array<{ id: Exclude<AchievementCategory, "path">; label: string }> = [
  { id: "first-steps", label: "Primeiros passos" },
  { id: "days", label: "Dias seguidos" },
  { id: "lessons", label: "Aulas em qualquer percurso" },
  { id: "answers", label: "Respostas certas" },
  { id: "tools", label: "Simuladores" },
];

export const DIFFICULTY_LABELS: Record<AchievementDifficulty, string> = {
  easy: "Fácil",
  medium: "Média",
  hard: "Difícil",
};

const LESSONS: [string, string] = ["aula", "aulas"];
const ANSWERS: [string, string] = ["resposta certa", "respostas certas"];
const DAYS: [string, string] = ["dia seguido", "dias seguidos"];
const TOOLS: [string, string] = ["simulador", "simuladores"];

/** As 6 medalhas de um percurso. Num ano com 16 aulas, as metas são 1, 4, 8, 12 e 16. */
function buildPathAchievements(coursePath: CoursePath): AchievementDefinition[] {
  const pathId = coursePath.courseId;
  const title = courses.find((course) => course.id === pathId)?.title ?? pathId;
  // "do 5.º ano", mas "do percurso Adultos".
  const ofPath = title.endsWith("ano") ? `do ${title}` : `do percurso ${title}`;
  // O total são as aulas planeadas: com poucas aulas escritas, uma meta de 0 abria as medalhas a todos.
  const total = getPathTotal(coursePath);
  const quarter = Math.round(total / 4);
  const half = Math.round(total / 2);
  const threeQuarters = Math.round((total * 3) / 4);

  const completedLessons = (ctx: AchievementContext): number =>
    ctx.progress.paths.find((path) => path.pathId === pathId)?.completedModules ?? 0;
  const base = { category: "path" as const, pathId, unit: LESSONS, count: completedLessons };

  return [
    {
      ...base,
      id: `percurso-${pathId}-primeira-aula`,
      title: `Primeira aula ${ofPath}`,
      description: `Concluíste a tua primeira aula ${ofPath}.`,
      condition: `Conclui uma aula ${ofPath}.`,
      difficulty: "easy",
      icon: "flag",
      target: 1,
    },
    {
      ...base,
      id: `percurso-${pathId}-um-quarto`,
      title: `${quarter} aulas ${ofPath}`,
      description: `Concluíste ${quarter} aulas ${ofPath}.`,
      condition: `Conclui ${quarter} aulas ${ofPath}.`,
      difficulty: "easy",
      icon: "book",
      target: quarter,
    },
    {
      ...base,
      id: `percurso-${pathId}-metade`,
      title: `Metade ${ofPath}`,
      description: `Concluíste ${half} das ${total} aulas ${ofPath}.`,
      condition: `Conclui ${half} aulas ${ofPath}.`,
      difficulty: "medium",
      icon: "compass",
      target: half,
    },
    {
      ...base,
      id: `percurso-${pathId}-tres-quartos`,
      title: `${threeQuarters} aulas ${ofPath}`,
      description: `Concluíste ${threeQuarters} das ${total} aulas ${ofPath}.`,
      condition: `Conclui ${threeQuarters} aulas ${ofPath}.`,
      difficulty: "medium",
      icon: "map",
      target: threeQuarters,
    },
    {
      ...base,
      id: `percurso-concluido-${pathId}`,
      title: `Percurso concluído: ${title}`,
      description: `Concluíste todas as aulas ${ofPath}.`,
      condition: `Conclui as ${total} aulas ${ofPath}.`,
      difficulty: "hard",
      icon: "medal",
      target: total,
    },
    {
      ...base,
      id: `percurso-${pathId}-a-primeira`,
      title: `À primeira: ${title}`,
      description: `Concluíste todas as aulas ${ofPath} e acertaste tudo à primeira em pelo menos ${half}.`,
      condition: `Conclui todas as aulas ${ofPath} e acerta em tudo à primeira em pelo menos ${half}.`,
      difficulty: "hard",
      icon: "trophy",
      unit: ["aula à primeira", "aulas à primeira"],
      count: (ctx) => ctx.perfectLessonsByPathId[pathId] ?? 0,
      target: half,
      alsoRequires: (ctx) => total > 0 && completedLessons(ctx) === total,
    },
  ];
}

function dayAchievement(days: number, difficulty: AchievementDifficulty): AchievementDefinition {
  return {
    id: `dias-seguidos-${days}`,
    title: `${days} dias seguidos`,
    description: `Usaste o ContaComigo ${days} dias seguidos.`,
    condition: `Faz alguma coisa numa aula ou abre um simulador, ${days} dias seguidos.`,
    category: "days",
    difficulty,
    icon: "calendar",
    unit: DAYS,
    // Uma sequência antiga que chegou à meta conta; senão, mostra a atual.
    count: (ctx) => (ctx.streak.longest >= days ? days : ctx.streak.current),
    target: days,
  };
}

function lessonAchievement(
  id: string,
  lessons: number,
  difficulty: AchievementDifficulty,
  icon: string,
): AchievementDefinition {
  return {
    id,
    title: `${lessons} aulas concluídas`,
    description: `Já concluíste ${lessons} aulas.`,
    condition: `Conclui ${lessons} aulas, em qualquer percurso.`,
    category: "lessons",
    difficulty,
    icon,
    unit: LESSONS,
    count: (ctx) => ctx.progress.completedModules,
    target: lessons,
  };
}

function answerAchievement(answers: number, difficulty: AchievementDifficulty): AchievementDefinition {
  return {
    id: `respostas-certas-${answers}`,
    title: `${answers} respostas certas`,
    description: `Já acertaste em ${answers} perguntas.`,
    condition: `Acerta em ${answers} perguntas, em qualquer percurso.`,
    category: "answers",
    difficulty,
    icon: "check",
    unit: ANSWERS,
    count: (ctx) => ctx.correctAnswers,
    target: answers,
  };
}

/** Medalhas para todos, seja qual for o percurso. */
const generalAchievements: AchievementDefinition[] = [
  {
    id: "perfil-criado",
    title: "Perfil criado",
    description: "Criaste o teu perfil no ContaComigo.",
    condition: "Cria o teu perfil na página Conta.",
    category: "first-steps",
    difficulty: "easy",
    icon: "user",
    count: (ctx) => (ctx.profile !== null && ctx.profile.name.trim() !== "" ? 1 : 0),
    target: 1,
  },
  {
    id: "percurso-preferido",
    title: "Rumo escolhido",
    description: "Escolheste o teu percurso.",
    condition: "Escolhe o teu percurso na página Conta.",
    category: "first-steps",
    difficulty: "easy",
    icon: "compass",
    count: (ctx) => (ctx.profile !== null && ctx.profile.preferredPathId !== null ? 1 : 0),
    target: 1,
  },
  {
    id: "primeiro-modulo-iniciado",
    title: "Primeiro passo",
    description: "Começaste a tua primeira aula.",
    condition: "Começa uma aula, em qualquer percurso.",
    category: "first-steps",
    difficulty: "easy",
    icon: "footsteps",
    // `startedModules` só conta aulas em curso, por isso soma-se as concluídas.
    count: (ctx) => ctx.progress.paths.reduce((sum, path) => sum + path.startedModules + path.completedModules, 0),
    target: 1,
  },

  dayAchievement(2, "easy"),
  dayAchievement(5, "medium"),
  dayAchievement(10, "hard"),

  {
    ...lessonAchievement("primeiro-modulo-concluido", 1, "easy", "flag"),
    title: "Aula concluída",
    description: "Concluíste a tua primeira aula.",
    condition: "Conclui uma aula, em qualquer percurso.",
  },
  lessonAchievement("cinco-modulos", 5, "easy", "book"),
  lessonAchievement("aulas-concluidas-10", 10, "medium", "book"),
  lessonAchievement("aulas-concluidas-16", 16, "medium", "star"),
  lessonAchievement("aulas-concluidas-30", 30, "hard", "star"),
  lessonAchievement("aulas-concluidas-50", 50, "hard", "trophy"),

  {
    ...answerAchievement(1, "easy"),
    id: "primeira-resposta-correta",
    title: "Primeira resposta certa",
    description: "Acertaste na tua primeira pergunta.",
    condition: "Acerta numa pergunta de qualquer aula.",
  },
  answerAchievement(50, "medium"),
  answerAchievement(150, "hard"),
  {
    id: "aulas-a-primeira-1",
    title: "Tudo à primeira",
    description: "Acertaste em todas as perguntas de uma aula à primeira.",
    condition: "Conclui uma aula sem errar nenhuma pergunta.",
    category: "answers",
    difficulty: "medium",
    icon: "star",
    unit: LESSONS,
    count: (ctx) => ctx.perfectLessons,
    target: 1,
  },
  {
    id: "aulas-a-primeira-10",
    title: "10 aulas à primeira",
    description: "Acertaste em tudo à primeira em 10 aulas.",
    condition: "Conclui 10 aulas sem errar nenhuma pergunta.",
    category: "answers",
    difficulty: "hard",
    icon: "trophy",
    unit: LESSONS,
    count: (ctx) => ctx.perfectLessons,
    target: 10,
  },

  {
    id: "primeiro-simulador",
    title: "Primeiro simulador",
    description: "Abriste um simulador pela primeira vez.",
    condition: "Abre um simulador na página Ferramentas.",
    category: "tools",
    difficulty: "easy",
    icon: "calculator",
    unit: TOOLS,
    count: (ctx) => ctx.toolsUsedCount,
    target: 1,
  },
  {
    id: "simuladores-3",
    title: "3 simuladores",
    description: "Já abriste 3 simuladores diferentes.",
    condition: "Abre 3 simuladores diferentes.",
    category: "tools",
    difficulty: "easy",
    icon: "calculator",
    unit: TOOLS,
    count: (ctx) => ctx.toolsUsedCount,
    target: 3,
  },
  {
    id: "todos-simuladores",
    title: "Todos os simuladores",
    description: "Já abriste todos os simuladores do ContaComigo.",
    condition: `Abre os ${tools.length} simuladores.`,
    category: "tools",
    difficulty: "medium",
    icon: "puzzle",
    unit: TOOLS,
    count: (ctx) => ctx.toolsUsedCount,
    target: tools.length,
  },
];

/**
 * Medalhas que já não se podem ganhar. Continuam aqui para quem as ganhou
 * não as perder; os outros não as veem.
 */
const retiredAchievements: AchievementDefinition[] = [
  {
    ...lessonAchievement("quinze-modulos", 15, "medium", "star"),
    retired: true,
  },
  {
    id: "todos-percursos",
    title: "Todos os percursos",
    description: "Concluíste todos os percursos do ContaComigo.",
    condition: "Conclui todos os percursos.",
    category: "lessons",
    difficulty: "hard",
    icon: "trophy",
    count: () => 0,
    target: 1,
    retired: true,
  },
  {
    id: "explorador-percursos",
    title: "Explorador",
    description: "Começaste aulas em todos os percursos.",
    condition: "Começa uma aula em cada percurso.",
    category: "lessons",
    difficulty: "hard",
    icon: "map",
    count: () => 0,
    target: 1,
    retired: true,
  },
];

/** Todas as medalhas (avaliadas por `evaluateAchievements`). */
export const achievementDefinitions: AchievementDefinition[] = [
  ...coursePaths.flatMap(buildPathAchievements),
  ...generalAchievements,
  ...retiredAchievements,
];
