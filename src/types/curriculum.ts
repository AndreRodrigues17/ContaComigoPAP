/**
 * Tipos do conteúdo educativo dos percursos (Fase 2).
 *
 * O conteúdo (textos, exemplos, perguntas, atividades) vive sempre em
 * ficheiros de dados tipados (`src/data/`) e é renderizado por componentes
 * reutilizáveis. Adicionar um módulo ou pergunta nova é só editar dados.
 */

/** Opção de resposta de uma pergunta. */
export type QuestionOption = {
  id: string;
  label: string;
};

/** Pergunta de escolha múltipla ou verdadeiro/falso, com feedback educativo. */
export type Question = {
  id: string;
  type: "multiple-choice" | "true-false";
  prompt: string;
  options: QuestionOption[];
  correctOptionId: string;
  /** Explicação mostrada depois de responder (certo ou errado). */
  explanation: string;
};

/** Item a classificar numa das categorias da atividade "classify". */
export type ClassifyItem = {
  id: string;
  label: string;
  correctCategoryId: string;
};

/** Categoria disponível na atividade "classify" (ex.: Preciso / Quero). */
export type ClassifyCategory = {
  id: string;
  label: string;
};

export type ClassifyActivityConfig = {
  categories: ClassifyCategory[];
  items: ClassifyItem[];
};

/** Atividade de formar uma quantia com moedas e notas de euro. */
export type CoinsActivityConfig = {
  /** Quantia a atingir, em cêntimos (evita erros de vírgula flutuante). */
  targetCents: number;
  /** Valores disponíveis, em cêntimos (moedas e/ou notas). */
  denominationsCents: number[];
};

/** Mealheiro interativo: guardar dinheiro até atingir um objetivo. */
export type PiggyBankActivityConfig = {
  goalLabel: string;
  goalCents: number;
  /** Valores que a criança pode escolher para "guardar" a cada semana. */
  weeklyOptionsCents: number[];
};

/** Item disponível para comprar na atividade "budget-choice". */
export type BudgetChoiceItem = {
  id: string;
  label: string;
  priceCents: number;
};

export type BudgetChoiceActivityConfig = {
  budgetCents: number;
  items: BudgetChoiceItem[];
};

/** Parte em que a mesada pode ser dividida (ex.: Guardar, Gastar, Partilhar). */
export type SplitAllowancePart = {
  id: string;
  label: string;
  /** Partes opcionais (ex.: "Partilhar") podem ficar a 0 €. */
  optional?: boolean;
};

export type SplitAllowanceActivityConfig = {
  totalCents: number;
  parts: SplitAllowancePart[];
};

/** Item a ordenar por prioridade (2.º Ciclo). */
export type PriorityItem = {
  id: string;
  label: string;
};

/**
 * Atividade de ordenar itens por prioridade (subir/descer, sem drag and drop).
 * `referenceOrder` é a ordem de referência usada só para dar feedback
 * explicativo — não existe uma única ordem "certa" rígida, mas uma
 * organização razoável de necessidades antes de desejos.
 */
export type PriorityOrderActivityConfig = {
  items: PriorityItem[];
  referenceOrder: string[];
  explanation: string;
};

/** Movimento de dinheiro (entrada ou saída) usado na atividade "balance". */
export type BalanceMovement = {
  id: string;
  label: string;
  amountCents: number;
  correctType: "receita" | "despesa";
};

export type BalanceActivityConfig = {
  movements: BalanceMovement[];
  /** Saldo inicial antes de considerar os movimentos (normalmente 0). */
  startingBalanceCents: number;
  /**
   * Textos próprios da atividade, para quando "receita/despesa" e "saldo do mês"
   * não encaixam (por exemplo, dinheiro que entra e sai de uma reserva). Cada
   * campo é opcional; sem ele usa-se o texto de sempre.
   */
  labels?: {
    /** Botão de quem classifica o movimento como entrada. */
    in?: string;
    /** Botão de quem classifica o movimento como saída. */
    out?: string;
    /** Pergunta do valor final. */
    question?: string;
    /** Início da mensagem de acerto; o valor certo é acrescentado a seguir. */
    right?: string;
    /** Mensagem quando ainda não está certo. */
    retry?: string;
  };
};

/** Categoria de despesa/poupança de um orçamento (2.º Ciclo). */
export type BudgetCategory = {
  id: string;
  label: string;
  /** Limite máximo que pode ser atribuído a esta categoria, em cêntimos. */
  maxCents?: number;
};

export type BudgetPlannerActivityConfig = {
  totalCents: number;
  categories: BudgetCategory[];
};

/** Planeador de um objetivo de poupança com prazo (2.º Ciclo). */
export type SavingsGoalActivityConfig = {
  goalLabel: string;
  goalCents: number;
  /** Valores semanais sugeridos para o aluno experimentar. */
  suggestedWeeklyCents: number[];
  /**
   * Nome do período de poupança usado nos textos (Fase 6): "semana" (padrão,
   * usado pelo 2.º Ciclo) ou "mês" (usado no fundo de emergência de Adultos).
   * Não afeta o cálculo, só a linguagem apresentada.
   */
  periodLabel?: "semana" | "mês";
};

/** Oferta a comparar na atividade "compare-offers". */
export type Offer = {
  id: string;
  label: string;
  /** Preço original, em cêntimos. */
  originalPriceCents: number;
  /** Desconto em percentagem (0 se não houver desconto nesta oferta). */
  discountPercent: number;
};

export type CompareOffersActivityConfig = {
  productLabel: string;
  offers: Offer[];
  /** Id da oferta que é realmente a mais barata (calculado nos dados, verificado no componente). */
  bestOfferId: string;
};

/** Par termo/definição a associar na atividade "match-pairs" (3.º Ciclo). */
export type MatchPair = {
  id: string;
  term: string;
  definition: string;
};

export type MatchPairsActivityConfig = {
  pairs: MatchPair[];
};

/**
 * Cenário de juros simples (3.º Ciclo): capital inicial, taxa de juro anual
 * (percentagem) e prazo em anos. O aluno tenta calcular o total de juros
 * ganhos antes de ver a fórmula aplicada passo a passo e a tabela ano a ano.
 */
export type SimpleInterestActivityConfig = {
  scenarioLabel: string;
  capitalCents: number;
  ratePercent: number;
  years: number;
};

/** Produto usado para comparar preços de dois anos diferentes (3.º Ciclo). */
export type PriceChangeProduct = {
  id: string;
  label: string;
  priceThenCents: number;
  priceNowCents: number;
};

/**
 * Atividade "Quanto custava antes?": compara o preço de um cesto de
 * produtos em dois anos e a quantidade que um valor fixo permite comprar
 * em cada ano (poder de compra).
 */
export type PriceChangeActivityConfig = {
  yearThen: number;
  yearNow: number;
  products: PriceChangeProduct[];
  /** Valor fixo usado para ilustrar o poder de compra, em cêntimos. */
  fixedAmountCents: number;
};

/**
 * Compara pagar a pronto com pagar a prestações (com juro incluído no
 * valor de cada prestação) para o mesmo produto.
 */
export type InstallmentsActivityConfig = {
  productLabel: string;
  cashPriceCents: number;
  installmentsCount: number;
  installmentAmountCents: number;
};

/** Objetivo financeiro de curto, médio ou longo prazo (3.º Ciclo). */
export type FinancialGoal = {
  id: string;
  term: "curto" | "medio" | "longo";
  label: string;
  targetCents: number;
  months: number;
};

export type GoalsPlanActivityConfig = {
  goals: FinancialGoal[];
};

/* ----------------------------------------------------------------------- */
/* Ensino Secundário (Fase 5)                                               */
/* ----------------------------------------------------------------------- */

/** Um desconto no recibo de vencimento (ex.: IRS, Segurança Social). */
export type PayslipDeduction = {
  id: string;
  label: string;
  amountCents: number;
};

/**
 * Recibo de vencimento fictício: rendimento bruto, lista de descontos e um
 * eventual subsídio não sujeito a desconto (ex.: subsídio de alimentação),
 * somado depois de calculado o líquido. O aluno tenta calcular o total de
 * descontos e o valor líquido a receber antes de ver o recibo completo.
 */
export type PayslipActivityConfig = {
  employeeLabel: string;
  monthLabel: string;
  grossCents: number;
  deductions: PayslipDeduction[];
  /** Subsídio não sujeito a desconto (ex.: subsídio de alimentação), em cêntimos. */
  allowanceCents?: number;
};

/**
 * Comparador de juro simples vs. juro composto, com entrada mensal
 * opcional, ao longo de vários anos.
 */
export type CompoundInterestActivityConfig = {
  scenarioLabel: string;
  capitalCents: number;
  ratePercent: number;
  years: number;
  /** Entrada mensal opcional, em cêntimos (0 = sem entradas adicionais). */
  monthlyContributionCents?: number;
};

/**
 * Simulador de prestação de um crédito (montante, taxa anual, prazo em
 * meses), com sistema de amortização francês (prestação constante).
 *
 * Campos opcionais (Fase 6, Adultos), sem alterar o comportamento de quem
 * já usava esta atividade sem eles:
 * - `netMonthlyIncomeCents`: mostra a taxa de esforço da prestação face ao
 *   rendimento mensal líquido indicado;
 * - `downPaymentCents`: mostra a entrada paga antes de pedir o crédito
 *   (ex.: crédito habitação), como informação adicional;
 * - `comparisonAnnualRatePercent`: mostra, lado a lado, o impacto de uma
 *   subida da taxa de juro anual para este valor (ex.: cenário de subida
 *   da Euribor).
 */
export type LoanSimulatorActivityConfig = {
  loanLabel: string;
  principalCents: number;
  annualRatePercent: number;
  months: number;
  netMonthlyIncomeCents?: number;
  downPaymentCents?: number;
  comparisonAnnualRatePercent?: number;
};

/** Um escalão de IRS fictício e simplificado, usado na atividade "tax-calculator". */
export type TaxCalculatorBracket = {
  /** Limite superior do escalão, em cêntimos. `null` = sem limite (último escalão). */
  upToCents: number | null;
  ratePercent: number;
};

/**
 * Duas partes: calcular o IVA de uma compra e calcular o IRS de um
 * rendimento com escalões fictícios simplificados (para ilustrar o
 * conceito de taxa marginal).
 */
export type TaxCalculatorActivityConfig = {
  vat: {
    productLabel: string;
    priceWithoutVatCents: number;
    vatRatePercent: number;
  };
  irs: {
    incomeLabel: string;
    incomeCents: number;
    brackets: TaxCalculatorBracket[];
  };
};

/** Nível de risco de um produto financeiro fictício. */
export type RiskLevel = "baixo" | "medio" | "alto";

/** Nível de liquidez (facilidade de resgatar o dinheiro) de um produto financeiro fictício. */
export type LiquidityLevel = "alta" | "media" | "baixa";

/** Produto financeiro fictício a classificar por risco e liquidez. */
export type RiskProduct = {
  id: string;
  label: string;
  correctRisk: RiskLevel;
  correctLiquidity: LiquidityLevel;
};

export type RiskClassifyActivityConfig = {
  products: RiskProduct[];
};

/** Posição de uma carteira: valor investido e sensibilidade a cada cenário de mercado. */
export type PortfolioPosition = {
  id: string;
  label: string;
  amountCents: number;
  /** Multiplicador aplicado à variação do cenário (1 = segue o cenário tal e qual). */
  returnMultiplier: number;
};

/** Cenário de mercado fictício (ex.: bom, médio, mau), com uma variação em percentagem. */
export type MarketScenario = {
  id: string;
  label: string;
  returnPercent: number;
};

/**
 * Simulação de diversificação: compara uma carteira concentrada (normalmente
 * uma só posição) com uma carteira diversificada (várias posições), ao
 * longo de cenários de mercado fixos e fictícios.
 */
export type DiversificationActivityConfig = {
  totalInvestedCents: number;
  concentratedPortfolio: PortfolioPosition[];
  diversifiedPortfolio: PortfolioPosition[];
  scenarios: MarketScenario[];
};

/* ----------------------------------------------------------------------- */
/* Adultos (Fase 6)                                                         */
/* ----------------------------------------------------------------------- */

/** Uma dívida fictícia usada na atividade "debt-strategy" (bola de neve vs. avalanche). */
export type DebtStrategyDebt = {
  id: string;
  label: string;
  balanceCents: number;
  annualRatePercent: number;
  minPaymentCents: number;
};

/**
 * Compara duas estratégias de pagamento de várias dívidas em simultâneo:
 * "bola de neve" (paga primeiro a dívida com menor saldo) e "avalanche"
 * (paga primeiro a dívida com maior taxa de juro), com o mesmo orçamento
 * mensal total disponível para as duas.
 */
export type DebtStrategyActivityConfig = {
  debts: DebtStrategyDebt[];
  /** Orçamento mensal total disponível para pagar todas as dívidas, em cêntimos. */
  monthlyBudgetCents: number;
};

/** Um ano de custos ao longo da comparação "arrendar vs. comprar". */
export type RentVsBuyYearlyCost = {
  year: number;
  rentCostCents: number;
  buyCostCents: number;
};

/**
 * Compara o custo total de arrendar com o de comprar casa, numa janela de
 * tempo fixa (em anos), com valores fictícios simplificados.
 */
export type RentVsBuyActivityConfig = {
  years: number;
  /** Renda mensal inicial, em cêntimos. */
  initialMonthlyRentCents: number;
  /** Aumento anual da renda, em percentagem (ex.: 2 para 2 % ao ano). */
  annualRentIncreasePercent: number;
  /** Preço de compra da casa, em cêntimos. */
  homePriceCents: number;
  /** Entrada (percentagem do preço de compra). */
  downPaymentPercent: number;
  /** Custos iniciais únicos (IMT, imposto de selo, escritura...), em percentagem do preço de compra. */
  initialCostsPercent: number;
  annualRatePercent: number;
  loanMonths: number;
  monthlyCondominiumCents: number;
  annualMaintenanceCents: number;
  annualImiCents: number;
};

/**
 * Simulação de poupança para a reforma: capital inicial, entrada mensal,
 * taxa de retorno anual hipotética e, opcionalmente, a inflação anual
 * esperada, para mostrar o valor final em termos nominais e reais (poder
 * de compra de hoje).
 */
export type RetirementSimActivityConfig = {
  scenarioLabel: string;
  currentAge: number;
  retirementAge: number;
  monthlyContributionCents: number;
  annualReturnRatePercent: number;
  /** Inflação anual esperada, em percentagem (0 = não considerar inflação). */
  annualInflationPercent?: number;
};

/**
 * Compara o efeito de duas comissões de gestão diferentes (ex.: 0,3 % vs.
 * 2 % ao ano) sobre o mesmo capital inicial, taxa de retorno bruta e prazo,
 * ao longo de vários anos.
 */
export type FeesImpactActivityConfig = {
  scenarioLabel: string;
  capitalCents: number;
  grossAnnualReturnPercent: number;
  years: number;
  lowFeePercent: number;
  highFeePercent: number;
};

/**
 * Atividade prática de um módulo.
 * União discriminada por `type`: o `config` correspondente é sempre do tipo certo.
 */
export type Activity =
  | {
      id: string;
      type: "classify";
      title: string;
      instructions: string;
      config: ClassifyActivityConfig;
    }
  | {
      id: string;
      type: "coins";
      title: string;
      instructions: string;
      config: CoinsActivityConfig;
    }
  | {
      id: string;
      type: "piggy-bank";
      title: string;
      instructions: string;
      config: PiggyBankActivityConfig;
    }
  | {
      id: string;
      type: "budget-choice";
      title: string;
      instructions: string;
      config: BudgetChoiceActivityConfig;
    }
  | {
      id: string;
      type: "split-allowance";
      title: string;
      instructions: string;
      config: SplitAllowanceActivityConfig;
    }
  | {
      id: string;
      type: "priority-order";
      title: string;
      instructions: string;
      config: PriorityOrderActivityConfig;
    }
  | {
      id: string;
      type: "balance";
      title: string;
      instructions: string;
      config: BalanceActivityConfig;
    }
  | {
      id: string;
      type: "budget-planner";
      title: string;
      instructions: string;
      config: BudgetPlannerActivityConfig;
    }
  | {
      id: string;
      type: "savings-goal";
      title: string;
      instructions: string;
      config: SavingsGoalActivityConfig;
    }
  | {
      id: string;
      type: "compare-offers";
      title: string;
      instructions: string;
      config: CompareOffersActivityConfig;
    }
  | {
      id: string;
      type: "match-pairs";
      title: string;
      instructions: string;
      config: MatchPairsActivityConfig;
    }
  | {
      id: string;
      type: "simple-interest";
      title: string;
      instructions: string;
      config: SimpleInterestActivityConfig;
    }
  | {
      id: string;
      type: "price-change";
      title: string;
      instructions: string;
      config: PriceChangeActivityConfig;
    }
  | {
      id: string;
      type: "installments";
      title: string;
      instructions: string;
      config: InstallmentsActivityConfig;
    }
  | {
      id: string;
      type: "goals-plan";
      title: string;
      instructions: string;
      config: GoalsPlanActivityConfig;
    }
  | {
      id: string;
      type: "payslip";
      title: string;
      instructions: string;
      config: PayslipActivityConfig;
    }
  | {
      id: string;
      type: "compound-interest";
      title: string;
      instructions: string;
      config: CompoundInterestActivityConfig;
    }
  | {
      id: string;
      type: "loan-simulator";
      title: string;
      instructions: string;
      config: LoanSimulatorActivityConfig;
    }
  | {
      id: string;
      type: "tax-calculator";
      title: string;
      instructions: string;
      config: TaxCalculatorActivityConfig;
    }
  | {
      id: string;
      type: "risk-classify";
      title: string;
      instructions: string;
      config: RiskClassifyActivityConfig;
    }
  | {
      id: string;
      type: "diversification";
      title: string;
      instructions: string;
      config: DiversificationActivityConfig;
    }
  | {
      id: string;
      type: "debt-strategy";
      title: string;
      instructions: string;
      config: DebtStrategyActivityConfig;
    }
  | {
      id: string;
      type: "rent-vs-buy";
      title: string;
      instructions: string;
      config: RentVsBuyActivityConfig;
    }
  | {
      id: string;
      type: "retirement-sim";
      title: string;
      instructions: string;
      config: RetirementSimActivityConfig;
    }
  | {
      id: string;
      type: "fees-impact";
      title: string;
      instructions: string;
      config: FeesImpactActivityConfig;
    };

/** Exemplo do dia a dia usado para ilustrar a lição. */
export type Example = {
  id: string;
  title: string;
  text: string;
};

/** Bloco da secção "Aprender" de uma aula longa. */
export type LessonContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] };

/** Conteúdo de aprendizagem de um módulo. */
export type Lesson = {
  id: string;
  title: string;
  description: string;
  /** Bloco inicial de introdução/apresentação do tema (antes de "Aprender"). */
  intro: string[];
  /**
   * Texto corrido da secção "Aprender" (parágrafos; cada lista junta-se numa só
   * frase "a; b; c"). É o que o assistente lê. Não inclui títulos nem tabelas.
   */
  content: string[];
  /**
   * Só existe quando "Aprender" tem mais do que parágrafos (títulos, listas ou
   * tabelas). Quando existe, é isto que se mostra em vez de `content`.
   */
  blocks?: LessonContentBlock[];
  examples: Example[];
  activities: Activity[];
  questions: Question[];
};

/** Módulo de um percurso: uma unidade completa de aprendizagem. */
export type Module = {
  id: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  /** Pontos-chave mostrados no resumo final do módulo. */
  summary: string[];
  conclusion: string;
  /** Aula prática ou teste de fim de nível (as outras são aulas normais). */
  kind?: "practice" | "test";
  /** Parágrafos de "Relembrar", no início da aula (resumo da aula anterior). */
  recap?: string[];
};

/** Aula prevista num plano, escrita ou ainda por escrever. */
export type PlannedLesson = {
  id: string;
  /** Posição na sequência do percurso, a começar em 1. */
  order: number;
  title: string;
  description: string;
  kind: "lesson" | "practice" | "test";
};

/** Grupo de aulas sobre um tema, dentro de um nível. */
export type PlannedBlock = {
  title: string;
  lessons: PlannedLesson[];
};

/** Nível de dificuldade de um percurso (ex.: Inicial, Básico). */
export type PathLevel = {
  number: number;
  title: string;
  description: string;
  blocks: PlannedBlock[];
};

/** Percurso de aprendizagem completo: liga-se ao `Course` da Fase 1. */
export type CoursePath = {
  /** Corresponde ao `id` do `Course` em `src/data/courses.ts`. */
  courseId: string;
  /** Aulas já escritas. */
  modules: Module[];
  /** Plano completo, com as aulas ainda por escrever. Só nos percursos por níveis. */
  levels?: PathLevel[];
};

/** Estado de progresso de um módulo, guardado em localStorage. */
export type ModuleProgress = {
  moduleId: string;
  /** Id da atividade -> concluída ou não. */
  activitiesCompleted: Record<string, boolean>;
  /** Id da pergunta -> respondida corretamente ou não. */
  questionsCorrect: Record<string, boolean>;
  /**
   * Id da pergunta -> vezes que errou. Sem entrada = não se sabe (respostas
   * dadas antes de isto ser guardado). "Certa à primeira" é certa com 0 erros.
   */
  questionErrors?: Record<string, number>;
  completed: boolean;
  completedAt: string | null;
};

/** Estado de progresso de um percurso completo. */
export type CourseProgress = {
  courseId: string;
  modules: Record<string, ModuleProgress>;
};

/** Estado apresentado nos cartões de módulo. */
export type ModuleStatus = "not-started" | "in-progress" | "completed";
