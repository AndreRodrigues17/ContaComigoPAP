/**
 * Tipos centrais da plataforma ContaComigo (Fase 1).
 *
 * Os percursos e as ferramentas vivem em ficheiros de dados tipados
 * (`src/data/`) e são renderizados pelos componentes através de `.map()`.
 * Para adicionar um percurso ou ferramenta no futuro, basta editar os dados.
 *
 * NOTA PARA FASES FUTURAS: os tipos `Course` e `Tool` estão preparados para
 * serem estendidos com módulos, aulas, atividades e perguntas, por exemplo:
 *
 *   type Course = { ...; modules?: Module[] };
 *   type Module = { id: string; title: string; lessons: Lesson[]; ... };
 *
 * sem ser necessário reconstruir os componentes de cartão e listagem.
 */

/** Estado de disponibilidade de um percurso ou ferramenta. */
export type AvailabilityStatus = "available" | "coming-soon";

/** Tema visual da aplicação. */
export type Theme = "light" | "dark";

/**
 * Percurso de aprendizagem (ex.: 1.º Ciclo, Adultos).
 * O campo `order` define a ordem de apresentação nas listagens.
 */
/** Ano de escolaridade dentro de um ciclo; `courseId` liga-o ao percurso com as aulas. */
export type SchoolYear = {
  label: string;
  courseId?: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  /** Nível de ensino e/ou faixa etária (ex.: "1.º Ciclo · 6–10 anos"). */
  level: string;
  order: number;
  status: AvailabilityStatus;
  /** Objetivos deste percurso, mostrados na página do percurso (Fase 6). */
  goals: string[];
  /**
   * Anos de escolaridade dentro do percurso (ex.: 3.º e 4.º ano no 1.º Ciclo).
   * Só os ciclos escolares têm anos; os Adultos não.
   */
  schoolYears?: SchoolYear[];
};

/**
 * Ferramenta prática (calculadora/simulador) da página Ferramentas.
 * `recommendedLevel` é o nível recomendado mostrado no cartão (ex.: "A
 * partir do 3.º Ciclo"). `relatedPathIds` (Fase 7) é opcional e liga a
 * ferramenta a percursos onde faz sentido sugeri-la.
 */
export type Tool = {
  id: string;
  title: string;
  description: string;
  status: AvailabilityStatus;
  recommendedLevel: string;
  relatedPathIds?: string[];
};

// Tipos da área "Conta e Progresso" (Fase 8) vivem em `./account` e são
// reexportados aqui, tal como os restantes tipos do projeto.
export type {
  CompletedModuleEntry,
  ExportedData,
  GlobalProgressSummary,
  PathProgressSummary,
  UserProfile,
} from "./account";

// Tipos do Assistente/FAQ (Fase 11) vivem em `./faq` e são reexportados
// aqui.
export type {
  ChatMessage,
  FaqCategory,
  FaqEntry,
} from "./faq";

// Tipos do Dashboard (Fase 10) vivem em `./dashboard` e são reexportados
// aqui.
export type {
  DashboardData,
  DashboardSummary,
  NextAchievementHint,
  NextStep,
  RecentActivityItem,
  ToolStatus,
} from "./dashboard";

// Tipos de medalhas, conquistas e certificados (Fase 9) vivem em
// `./achievements` e são reexportados aqui.
export type {
  AchievementCategory,
  AchievementContext,
  AchievementDefinition,
  AchievementDifficulty,
  CertificateInfo,
  UnlockedAchievement,
} from "./achievements";

// Tipos do conteúdo educativo dos percursos (módulos, lições, atividades,
// perguntas e progresso) vivem em `./curriculum` e são reexportados aqui
// para poderem continuar a ser importados a partir de "../types".
export type {
  Activity,
  BalanceActivityConfig,
  BalanceMovement,
  BudgetCategory,
  BudgetChoiceActivityConfig,
  BudgetChoiceItem,
  BudgetPlannerActivityConfig,
  ClassifyActivityConfig,
  ClassifyCategory,
  ClassifyItem,
  CoinsActivityConfig,
  CompareOffersActivityConfig,
  CompoundInterestActivityConfig,
  CoursePath,
  CourseProgress,
  DebtStrategyActivityConfig,
  DebtStrategyDebt,
  DiversificationActivityConfig,
  Example,
  FeesImpactActivityConfig,
  FinancialGoal,
  GoalsPlanActivityConfig,
  InstallmentsActivityConfig,
  Lesson,
  LessonContentBlock,
  LiquidityLevel,
  LoanSimulatorActivityConfig,
  MarketScenario,
  MatchPair,
  MatchPairsActivityConfig,
  Module,
  ModuleProgress,
  ModuleStatus,
  Offer,
  PathLevel,
  PayslipActivityConfig,
  PayslipDeduction,
  PiggyBankActivityConfig,
  PlannedBlock,
  PlannedLesson,
  PortfolioPosition,
  PriceChangeActivityConfig,
  PriceChangeProduct,
  PriorityItem,
  PriorityOrderActivityConfig,
  Question,
  QuestionOption,
  RentVsBuyActivityConfig,
  RentVsBuyYearlyCost,
  RetirementSimActivityConfig,
  RiskClassifyActivityConfig,
  RiskLevel,
  RiskProduct,
  SavingsGoalActivityConfig,
  SimpleInterestActivityConfig,
  SplitAllowanceActivityConfig,
  SplitAllowancePart,
  TaxCalculatorActivityConfig,
  TaxCalculatorBracket,
} from "./curriculum";
