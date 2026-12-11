/**
 * Funções de cálculo financeiro puras (Fase 3.º Ciclo — Fase 4 do projeto).
 *
 * Ficam aqui, separadas dos componentes, para poderem ser reutilizadas por
 * futuros simuladores (página "Ferramentas") sem duplicar lógica.
 *
 * Regra de arredondamento única do projeto: todos os cálculos monetários
 * trabalham em cêntimos inteiros; qualquer resultado intermédio em cêntimos
 * é arredondado ao cêntimo mais próximo com `Math.round` antes de ser usado
 * outra vez (nunca se acumulam frações de cêntimo).
 */

/** Uma linha da tabela ano a ano de uma simulação de juro simples. */
export type SimpleInterestYear = {
  year: number;
  interestCents: number;
  totalCents: number;
};

/**
 * Juro simples: os juros de cada ano incidem sempre sobre o capital já
 * entregue (capital inicial + entradas mensais acumuladas) e são pagos no
 * FIM do ano, sobre esse saldo — mas nunca sobre juros anteriores: no juro
 * simples o utilizador retira os juros de cada ano, por isso eles não
 * aumentam o capital que rende no ano seguinte. Ao contrário do juro
 * composto, em que os juros de um ano passam a fazer parte do capital que
 * rende juros no ano seguinte. É essa diferença (juros a renderem juros ou
 * retirados) que a comparação simples vs. composto pretende mostrar; por
 * isso, se houver entrada mensal, ela tem de ser tida em conta em ambos os
 * lados da comparação, senão o "juro simples" fica artificialmente parado.
 *
 * As entradas mensais do próprio ano contam para os juros desse ano: ex.
 * com 1200 € iniciais e 100 €/mês a 5 %, o 1.º ano rende 5 % de 2400 €
 * (2400 € no fim do ano), não 5 % de 1200 €.
 *
 * `ratePercent` é a taxa de juro anual (ex.: 5 para 5 %).
 * `monthlyContributionCents` é opcional (0 por omissão, para não alterar o
 * comportamento de quem já usava esta função sem entradas mensais).
 * `depositCreditTiming` controla quando as entradas do próprio ano começam
 * a render: "annual" (omissão — rendem o ano inteiro, como se estivessem no
 * capital desde o início do ano) ou "monthly" (rendem apenas a partir do
 * mês seguinte ao depósito, em aproximação mensal — usado na comparação
 * com capitalização mensal para que ambos os lados usem o mesmo critério;
 * sem isto, o "simples" aparecia a render mais do que o composto nos
 * primeiros anos, o que seria falso).
 */
export function calculateSimpleInterest(
  capitalCents: number,
  ratePercent: number,
  years: number,
  monthlyContributionCents = 0,
  depositCreditTiming: "annual" | "monthly" = "annual",
): { yearByYear: SimpleInterestYear[]; totalInterestCents: number; finalTotalCents: number } {
  const yearByYear: SimpleInterestYear[] = [];
  let contributedSoFarCents = capitalCents;
  let cumulativeInterestCents = 0;

  // No crédito "monthly", as entradas do próprio ano rendem em média meio
  // ano: 12 depósitos que rendem 11, 10, ..., 0 meses = 66 meses-depósito
  // = 5,5 entradas a render o ano inteiro (mesma convenção do ramo mensal
  // de `calculateCompoundInterest`, em que o depósito do mês m começa a
  // render no mês seguinte).
  const sameYearDepositCreditCents =
    depositCreditTiming === "monthly" ? Math.round(monthlyContributionCents * 5.5) : 0;

  for (let year = 1; year <= years; year += 1) {
    // As entradas do ano ficam no capital antes dos juros do fim do ano…
    contributedSoFarCents += monthlyContributionCents * 12;
    // …que incidem sobre esse saldo, mas nunca sobre juros anteriores
    // (no juro simples o utilizador retira os juros de cada ano).
    // Crédito "annual": a base é o saldo do fim do ano (com as entradas do
    // ano). Crédito "monthly": as entradas do ano só rendem a partir do
    // mês seguinte ao depósito (crédito de 5,5 entradas em vez de 12).
    const interestBaseCents =
      depositCreditTiming === "annual"
        ? contributedSoFarCents
        : contributedSoFarCents - monthlyContributionCents * 12 + sameYearDepositCreditCents;
    const interestThisYearCents = Math.round((interestBaseCents * ratePercent) / 100);
    cumulativeInterestCents += interestThisYearCents;

    yearByYear.push({
      year,
      interestCents: cumulativeInterestCents,
      totalCents: contributedSoFarCents + cumulativeInterestCents,
    });
  }

  return {
    yearByYear,
    totalInterestCents: cumulativeInterestCents,
    finalTotalCents: contributedSoFarCents + cumulativeInterestCents,
  };
}

/**
 * Variação percentual entre um preço antigo e um preço novo (positiva se
 * subiu, negativa se desceu). Devolve `null` se o preço antigo for 0
 * (não é possível calcular uma variação percentual nesse caso).
 */
export function calculatePercentChange(priceThenCents: number, priceNowCents: number): number | null {
  if (priceThenCents === 0) return null;
  return ((priceNowCents - priceThenCents) / priceThenCents) * 100;
}

/**
 * Poder de compra de um valor fixo: quantas unidades de um produto esse
 * valor permite comprar a um determinado preço (parte inteira — não se
 * compram frações de produto).
 */
export function calculatePurchasingPower(fixedAmountCents: number, priceCents: number): number {
  if (priceCents <= 0) return 0;
  return Math.floor(fixedAmountCents / priceCents);
}

/**
 * Custo total de comprar a prestações (número de prestações × valor de
 * cada uma) e o custo extra face a pagar a pronto (o "juro" implícito).
 */
export function calculateInstallmentsTotal(
  installmentsCount: number,
  installmentAmountCents: number,
  cashPriceCents: number,
): { totalCents: number; extraCostCents: number } {
  const totalCents = installmentsCount * installmentAmountCents;
  return {
    totalCents,
    extraCostCents: totalCents - cashPriceCents,
  };
}

/**
 * Quanto é preciso poupar por mês para atingir um objetivo com um valor e
 * um prazo (em meses) definidos. Arredonda sempre para cima (ao cêntimo),
 * para garantir que o objetivo é mesmo atingido dentro do prazo.
 */
export function calculateMonthlyContribution(targetCents: number, months: number): number {
  if (months <= 0) return targetCents;
  return Math.ceil(targetCents / months);
}

/* --------------------------------------------------------------------- */
/* Ensino Secundário (Fase 5)                                             */
/* --------------------------------------------------------------------- */

/** Uma linha da tabela ano a ano de uma simulação de juro composto. */
export type CompoundInterestYear = {
  year: number;
  contributionsCents: number;
  interestCents: number;
  totalCents: number;
};

/**
 * Juro composto com capitalização anual e entrada mensal opcional.
 * Em cada ano: os juros incidem no FIM do ano sobre o total acumulado,
 * incluindo as entradas mensais desse ano (capital + juros anteriores +
 * entradas do ano) — e ficam no capital, a render juros no ano seguinte.
 * Este é o lado do "composto" da comparação com `calculateSimpleInterest`:
 * para que a única diferença entre as duas colunas seja os juros
 * renderem juros, as entradas do ano contam para os juros do próprio ano
 * nos dois lados (mesma convenção de crédito que o juro simples usa).
 *
 * `ratePercent` é a taxa de juro anual (ex.: 5 para 5 %).
 */
export function calculateCompoundInterest(
  capitalCents: number,
  ratePercent: number,
  years: number,
  monthlyContributionCents = 0,
  /**
   * Frequência de capitalização dos juros (Fase 7 — Ferramentas):
   * "annual" (padrão, comportamento inalterado desde a Fase 5: os juros de
   * cada ano incidem, no fim do ano, sobre o total acumulado incluindo as
   * entradas desse ano) ou
   * "monthly" (os juros incidem mês a mês, sobre o total acumulado nesse
   * mês, antes de somar a entrada mensal seguinte — mais preciso quando há
   * entradas mensais regulares).
   */
  compoundingFrequency: "annual" | "monthly" = "annual",
): { yearByYear: CompoundInterestYear[]; totalContributedCents: number; totalInterestCents: number; finalTotalCents: number } {
  if (compoundingFrequency === "monthly") {
    const yearByYear: CompoundInterestYear[] = [];
    const monthlyRate = ratePercent / 100 / 12;
    let runningTotal = capitalCents;
    let totalContributed = capitalCents;

    for (let year = 1; year <= years; year += 1) {
      let interestThisYearCents = 0;
      for (let month = 1; month <= 12; month += 1) {
        const interestCents = Math.round(runningTotal * monthlyRate);
        runningTotal += interestCents + monthlyContributionCents;
        interestThisYearCents += interestCents;
      }
      const contributionsThisYearCents = monthlyContributionCents * 12;
      totalContributed += contributionsThisYearCents;

      yearByYear.push({
        year,
        contributionsCents: contributionsThisYearCents,
        interestCents: interestThisYearCents,
        totalCents: runningTotal,
      });
    }

    return {
      yearByYear,
      totalContributedCents: totalContributed,
      totalInterestCents: runningTotal - totalContributed,
      finalTotalCents: runningTotal,
    };
  }

  const yearByYear: CompoundInterestYear[] = [];
  let runningTotal = capitalCents;
  let totalContributed = capitalCents;

  for (let year = 1; year <= years; year += 1) {
    const contributionsThisYearCents = monthlyContributionCents * 12;
    // Juros no fim do ano, sobre o saldo incluindo as entradas do ano.
    const interestCents = Math.round(((runningTotal + contributionsThisYearCents) * ratePercent) / 100);
    runningTotal += interestCents + contributionsThisYearCents;
    totalContributed += contributionsThisYearCents;

    yearByYear.push({
      year,
      contributionsCents: contributionsThisYearCents,
      interestCents,
      totalCents: runningTotal,
    });
  }

  const totalInterestCents = runningTotal - totalContributed;

  return {
    yearByYear,
    totalContributedCents: totalContributed,
    totalInterestCents,
    finalTotalCents: runningTotal,
  };
}

/**
 * Regra dos 72 (aproximação): número de anos necessários para duplicar um
 * capital a uma determinada taxa de juro anual (em percentagem). É só uma
 * aproximação didática, não um cálculo exato.
 */
export function estimateYearsToDouble(ratePercent: number): number | null {
  if (ratePercent <= 0) return null;
  return 72 / ratePercent;
}

/** Uma linha da tabela de amortização de um crédito. */
export type LoanInstallmentRow = {
  month: number;
  paymentCents: number;
  interestCents: number;
  principalCents: number;
  remainingBalanceCents: number;
};

/**
 * Prestação mensal de um crédito pelo sistema de amortização francês
 * (prestação constante), incluindo o caso de taxa de juro 0 % (a prestação
 * é simplesmente o montante dividido pelo número de meses).
 *
 * `annualRatePercent` é a TAN (taxa anual, ex.: 6 para 6 %); é convertida
 * internamente para uma taxa mensal (annualRatePercent / 100 / 12).
 *
 * Todas as prestações têm o mesmo valor (arredondado ao cêntimo); a última
 * prestação absorve o pequeno resto de arredondamento para que o saldo
 * final feche exatamente em zero.
 */
export function calculateLoanInstallment(
  principalCents: number,
  annualRatePercent: number,
  months: number,
): { paymentCents: number; totalPaidCents: number; totalInterestCents: number; schedule: LoanInstallmentRow[] } {
  if (months <= 0 || principalCents <= 0) {
    return { paymentCents: 0, totalPaidCents: 0, totalInterestCents: 0, schedule: [] };
  }

  const monthlyRate = annualRatePercent / 100 / 12;

  let paymentCents: number;
  if (monthlyRate === 0) {
    paymentCents = Math.round(principalCents / months);
  } else {
    const factor = Math.pow(1 + monthlyRate, months);
    paymentCents = Math.round((principalCents * monthlyRate * factor) / (factor - 1));
  }

  const schedule: LoanInstallmentRow[] = [];
  let remaining = principalCents;

  for (let month = 1; month <= months; month += 1) {
    const interestCents = monthlyRate === 0 ? 0 : Math.round(remaining * monthlyRate);
    const isLastMonth = month === months;
    // Na última prestação, ajusta-se o capital amortizado para que o saldo
    // remanescente feche exatamente em zero (absorve o resto de arredondamento).
    const principalPaidCents = isLastMonth ? remaining : Math.min(remaining, paymentCents - interestCents);
    const actualPaymentCents = isLastMonth ? principalPaidCents + interestCents : paymentCents;
    remaining = Math.max(0, remaining - principalPaidCents);

    schedule.push({
      month,
      paymentCents: actualPaymentCents,
      interestCents,
      principalCents: principalPaidCents,
      remainingBalanceCents: remaining,
    });
  }

  const totalPaidCents = schedule.reduce((sum, row) => sum + row.paymentCents, 0);
  const totalInterestCents = totalPaidCents - principalCents;

  return { paymentCents, totalPaidCents, totalInterestCents, schedule };
}

/**
 * Taxa de esforço: percentagem do rendimento mensal líquido que é gasta
 * numa prestação de crédito. Devolve `null` se o rendimento for 0 (não é
 * possível calcular a percentagem nesse caso).
 */
export function calculateEffortRate(installmentCents: number, netMonthlyIncomeCents: number): number | null {
  if (netMonthlyIncomeCents <= 0) return null;
  return (installmentCents / netMonthlyIncomeCents) * 100;
}

/**
 * Calcula o valor do IVA e o preço final a partir do preço sem IVA e de
 * uma taxa em percentagem.
 */
export function calculateVat(
  priceWithoutVatCents: number,
  vatRatePercent: number,
): { vatAmountCents: number; finalPriceCents: number } {
  const vatAmountCents = Math.round((priceWithoutVatCents * vatRatePercent) / 100);
  return { vatAmountCents, finalPriceCents: priceWithoutVatCents + vatAmountCents };
}

/** Um escalão de IRS fictício e simplificado: até `upToCents` (ou sem limite, se `null`), à taxa `ratePercent`. */
export type TaxBracket = {
  /** Limite superior do escalão, em cêntimos. `null` = sem limite (último escalão). */
  upToCents: number | null;
  ratePercent: number;
};

/** Uma linha do cálculo de imposto por escalões: quanto rendimento caiu neste escalão e quanto imposto gerou. */
export type TaxBracketBreakdownRow = {
  bracketIndex: number;
  fromCents: number;
  upToCents: number | null;
  ratePercent: number;
  taxableAmountCents: number;
  taxCents: number;
};

/**
 * Calcula o imposto (IRS) devido sobre um rendimento, aplicando escalões
 * progressivos (só a parte do rendimento dentro de cada escalão paga a
 * respetiva taxa — é o conceito de "taxa marginal"). Os escalões usados
 * são sempre fictícios e simplificados para fins educativos.
 */
export function calculateProgressiveTax(
  incomeCents: number,
  brackets: TaxBracket[],
): { totalTaxCents: number; breakdown: TaxBracketBreakdownRow[]; effectiveRatePercent: number } {
  let remainingIncome = incomeCents;
  let previousLimitCents = 0;
  let totalTaxCents = 0;
  const breakdown: TaxBracketBreakdownRow[] = [];

  for (let index = 0; index < brackets.length && remainingIncome > 0; index += 1) {
    const bracket = brackets[index];
    const bracketCapacityCents =
      bracket.upToCents === null ? remainingIncome : Math.max(0, bracket.upToCents - previousLimitCents);
    const taxableAmountCents = Math.min(remainingIncome, bracketCapacityCents);
    const taxCents = Math.round((taxableAmountCents * bracket.ratePercent) / 100);

    totalTaxCents += taxCents;
    breakdown.push({
      bracketIndex: index,
      fromCents: previousLimitCents,
      upToCents: bracket.upToCents,
      ratePercent: bracket.ratePercent,
      taxableAmountCents,
      taxCents,
    });

    remainingIncome -= taxableAmountCents;
    if (bracket.upToCents !== null) previousLimitCents = bracket.upToCents;
  }

  const effectiveRatePercent = incomeCents > 0 ? (totalTaxCents / incomeCents) * 100 : 0;

  return { totalTaxCents, breakdown, effectiveRatePercent };
}

/** Um cenário de mercado (ex.: bom, médio, mau) com uma percentagem de variação sobre o capital investido. */
export type MarketScenario = {
  id: string;
  label: string;
  returnPercent: number;
};

/** Resultado de uma carteira (concentrada ou diversificada) num cenário de mercado. */
export type PortfolioScenarioResult = {
  scenarioId: string;
  scenarioLabel: string;
  resultCents: number;
  changeCents: number;
};

/**
 * Simula o resultado de uma carteira composta por várias posições (cada uma
 * com um peso em cêntimos investidos e uma sensibilidade própria a cada
 * cenário, dada em `returnMultiplier` — 1 = segue o cenário normalmente,
 * valores diferentes simulam maior/menor volatilidade dessa posição) ao
 * longo de vários cenários de mercado fixos.
 *
 * Serve tanto para uma carteira concentrada (uma única posição com
 * `returnMultiplier: 1`) como para uma carteira diversificada (várias
 * posições com multiplicadores diferentes, que amortecem os extremos).
 */
export function calculatePortfolioScenarios(
  positions: { amountCents: number; returnMultiplier: number }[],
  scenarios: MarketScenario[],
): PortfolioScenarioResult[] {
  const totalInvestedCents = positions.reduce((sum, position) => sum + position.amountCents, 0);

  return scenarios.map((scenario) => {
    const resultCents = positions.reduce((sum, position) => {
      const effectiveReturnPercent = scenario.returnPercent * position.returnMultiplier;
      const positionResultCents = Math.round(position.amountCents * (1 + effectiveReturnPercent / 100));
      return sum + positionResultCents;
    }, 0);

    return {
      scenarioId: scenario.id,
      scenarioLabel: scenario.label,
      resultCents,
      changeCents: resultCents - totalInvestedCents,
    };
  });
}

/* --------------------------------------------------------------------- */
/* Adultos (Fase 6)                                                       */
/* --------------------------------------------------------------------- */

/**
 * Taxa de esforço de uma ou mais prestações face ao rendimento mensal
 * líquido do agregado. Alias explícito de `calculateEffortRate` para uso
 * no contexto de crédito de Adultos (mesma fórmula, nomes mais claros).
 */
export function calculateHouseholdEffortRate(
  totalMonthlyPaymentsCents: number,
  netMonthlyIncomeCents: number,
): number | null {
  return calculateEffortRate(totalMonthlyPaymentsCents, netMonthlyIncomeCents);
}

/** Uma dívida fictícia a incluir na simulação de estratégias de pagamento. */
export type DebtStrategyInput = {
  id: string;
  balanceCents: number;
  annualRatePercent: number;
  minPaymentCents: number;
};

/** Resultado de simular uma estratégia de pagamento de dívidas até ficar tudo pago. */
export type DebtPayoffResult =
  | { status: "ok"; months: number; totalPaidCents: number; totalInterestCents: number }
  | { status: "orcamento-insuficiente"; minimumRequiredCents: number }
  | { status: "prazo-demasiado-longo" };

const DEBT_STRATEGY_MAX_MONTHS = 600;

/**
 * Simula o pagamento de várias dívidas em simultâneo com um orçamento
 * mensal fixo, comparando duas estratégias de prioridade:
 *
 * - "bola-de-neve": paga primeiro a dívida com o **menor saldo** (motiva
 *   com vitórias rápidas, mesmo que não seja matematicamente ótimo);
 * - "avalanche": paga primeiro a dívida com a **maior taxa de juro**
 *   (matematicamente ótimo — menos juro total pago).
 *
 * Em cada mês: aplica-se o juro do mês a cada dívida em dívida, paga-se o
 * mínimo de cada uma, e qualquer sobra do orçamento mensal é usada para
 * amortizar mais depressa a dívida prioritária da estratégia escolhida.
 *
 * Trata dois casos inválidos com uma mensagem clara em vez de um cálculo
 * sem sentido: orçamento mensal insuficiente para cobrir sequer os
 * pagamentos mínimos, e simulações que nunca terminariam num prazo
 * realista (limite de 600 meses = 50 anos).
 */
export function simulateDebtPayoff(
  debts: DebtStrategyInput[],
  monthlyBudgetCents: number,
  strategy: "bola-de-neve" | "avalanche",
): DebtPayoffResult {
  const minimumRequiredCents = debts.reduce((sum, debt) => sum + debt.minPaymentCents, 0);
  if (monthlyBudgetCents < minimumRequiredCents) {
    return { status: "orcamento-insuficiente", minimumRequiredCents };
  }

  const priorityOrder =
    strategy === "bola-de-neve"
      ? [...debts].sort((a, b) => a.balanceCents - b.balanceCents)
      : [...debts].sort((a, b) => b.annualRatePercent - a.annualRatePercent);

  const remainingBalances = new Map(debts.map((debt) => [debt.id, debt.balanceCents]));
  let totalInterestCents = 0;
  let totalPaidCents = 0;
  let months = 0;

  const isFullyPaid = (): boolean => [...remainingBalances.values()].every((balance) => balance <= 0);

  while (!isFullyPaid()) {
    months += 1;
    if (months > DEBT_STRATEGY_MAX_MONTHS) {
      return { status: "prazo-demasiado-longo" };
    }

    let extraBudgetCents = monthlyBudgetCents;

    // Juro do mês + pagamento mínimo de cada dívida ainda em aberto.
    for (const debt of priorityOrder) {
      const balanceCents = remainingBalances.get(debt.id) ?? 0;
      if (balanceCents <= 0) continue;

      const monthlyRate = debt.annualRatePercent / 100 / 12;
      const interestCents = Math.round(balanceCents * monthlyRate);
      totalInterestCents += interestCents;

      const minPaymentCents = Math.min(debt.minPaymentCents, balanceCents + interestCents);
      const nextBalanceCents = Math.max(0, balanceCents + interestCents - minPaymentCents);

      remainingBalances.set(debt.id, nextBalanceCents);
      totalPaidCents += minPaymentCents;
      extraBudgetCents -= minPaymentCents;
    }

    // Sobra do orçamento: amortiza mais depressa a dívida prioritária da estratégia.
    for (const debt of priorityOrder) {
      if (extraBudgetCents <= 0) break;
      const balanceCents = remainingBalances.get(debt.id) ?? 0;
      if (balanceCents <= 0) continue;

      const extraPaymentCents = Math.min(extraBudgetCents, balanceCents);
      remainingBalances.set(debt.id, balanceCents - extraPaymentCents);
      totalPaidCents += extraPaymentCents;
      extraBudgetCents -= extraPaymentCents;
    }
  }

  return { status: "ok", months, totalPaidCents, totalInterestCents };
}

/** Um ano de custos acumulados na comparação entre arrendar e comprar casa. */
export type RentVsBuyYearResult = {
  year: number;
  cumulativeRentCents: number;
  cumulativeBuyCents: number;
};

/**
 * Compara o custo total acumulado de arrendar com o de comprar casa, ao
 * longo de uma janela de tempo fixa (em anos). Valores fictícios e
 * simplificados: a renda sobe uma percentagem fixa todos os anos; a compra
 * inclui entrada, custos iniciais únicos (ex.: impostos e escritura),
 * prestações do crédito habitação, condomínio, manutenção e IMI.
 */
export function calculateRentVsBuy(
  years: number,
  initialMonthlyRentCents: number,
  annualRentIncreasePercent: number,
  homePriceCents: number,
  downPaymentPercent: number,
  initialCostsPercent: number,
  monthlyLoanPaymentCents: number,
  monthlyCondominiumCents: number,
  annualMaintenanceCents: number,
  annualImiCents: number,
): { yearByYear: RentVsBuyYearResult[]; totalRentCents: number; totalBuyCents: number } {
  const downPaymentCents = Math.round((homePriceCents * downPaymentPercent) / 100);
  const initialCostsCents = Math.round((homePriceCents * initialCostsPercent) / 100);

  const yearByYear: RentVsBuyYearResult[] = [];
  let currentMonthlyRentCents = initialMonthlyRentCents;
  let cumulativeRentCents = 0;
  let cumulativeBuyCents = downPaymentCents + initialCostsCents;

  for (let year = 1; year <= years; year += 1) {
    cumulativeRentCents += currentMonthlyRentCents * 12;
    cumulativeBuyCents +=
      monthlyLoanPaymentCents * 12 + monthlyCondominiumCents * 12 + annualMaintenanceCents + annualImiCents;

    yearByYear.push({ year, cumulativeRentCents, cumulativeBuyCents });

    currentMonthlyRentCents = Math.round(currentMonthlyRentCents * (1 + annualRentIncreasePercent / 100));
  }

  return {
    yearByYear,
    totalRentCents: cumulativeRentCents,
    totalBuyCents: cumulativeBuyCents,
  };
}

/**
 * Valor real (poder de compra de hoje) de um montante futuro, depois de
 * descontar uma inflação anual constante ao longo de vários anos.
 */
export function calculateRealValue(nominalCents: number, annualInflationPercent: number, years: number): number {
  if (annualInflationPercent <= 0) return nominalCents;
  return Math.round(nominalCents / Math.pow(1 + annualInflationPercent / 100, years));
}

/* --------------------------------------------------------------------- */
/* Ferramentas / simuladores (Fase 7)                                     */
/* --------------------------------------------------------------------- */

/**
 * Número de meses necessários para atingir um valor em falta, poupando um
 * valor fixo por mês. Devolve `null` se a entrada mensal for 0 ou negativa
 * (nunca se atingiria o objetivo).
 */
export function calculateMonthsToReachGoal(remainingCents: number, monthlyContributionCents: number): number | null {
  if (monthlyContributionCents <= 0) return remainingCents <= 0 ? 0 : null;
  if (remainingCents <= 0) return 0;
  return Math.ceil(remainingCents / monthlyContributionCents);
}

/** Um mês da evolução de um plano de poupança (calculadora de poupança — Ferramentas). */
export type SavingsPlanMonth = { month: number; savedCents: number };

/**
 * Constrói a evolução mês a mês de um plano de poupança, a partir do valor
 * já poupado, da entrada mensal e do número de meses a simular. O valor
 * acumulado nunca ultrapassa o objetivo (para nunca mostrar mais do que o
 * necessário no gráfico/tabela).
 */
export function buildSavingsPlanSeries(
  alreadySavedCents: number,
  monthlyContributionCents: number,
  months: number,
  goalCents: number,
): SavingsPlanMonth[] {
  const rows: SavingsPlanMonth[] = [];
  let accumulated = alreadySavedCents;
  for (let month = 1; month <= months; month += 1) {
    accumulated = Math.min(accumulated + monthlyContributionCents, goalCents);
    rows.push({ month, savedCents: accumulated });
  }
  return rows;
}

/** Tipo de despesa considerado na calculadora de orçamento (Ferramentas). */
export type BudgetExpenseType = "fixa" | "variavel" | "ocasional";

/** Uma despesa introduzida livremente pelo utilizador na calculadora de orçamento. */
export type BudgetExpenseInput = {
  id: string;
  name: string;
  amountCents: number;
  type: BudgetExpenseType;
};

/** Resumo calculado de um orçamento com rendimento e despesas livres. */
export type BudgetSummary = {
  totalExpensesCents: number;
  balanceCents: number;
  /** Percentagem do rendimento que sobra (pode ser negativa, se as despesas excederem o rendimento). */
  savingsRatePercent: number;
  totalsByType: Record<BudgetExpenseType, number>;
  /** Percentagem de cada tipo de despesa sobre o total de despesas (0 se não houver despesas). */
  percentByType: Record<BudgetExpenseType, number>;
};

/**
 * Calcula o resumo de um orçamento livre: total de despesas, saldo, taxa de
 * poupança e a distribuição por tipo (fixa/variável/ocasional). Usada pela
 * ferramenta de Orçamento, que — ao contrário do `budget-planner` dos
 * percursos (distribuir um total fixo por categorias) — parte de uma lista
 * dinâmica de despesas introduzidas livremente pelo utilizador.
 */
export function calculateBudgetSummary(incomeCents: number, expenses: BudgetExpenseInput[]): BudgetSummary {
  const totalsByType: Record<BudgetExpenseType, number> = { fixa: 0, variavel: 0, ocasional: 0 };
  for (const expense of expenses) {
    totalsByType[expense.type] += expense.amountCents;
  }

  const totalExpensesCents = totalsByType.fixa + totalsByType.variavel + totalsByType.ocasional;
  const balanceCents = incomeCents - totalExpensesCents;
  const savingsRatePercent = incomeCents > 0 ? (balanceCents / incomeCents) * 100 : 0;

  const percentByType: Record<BudgetExpenseType, number> =
    totalExpensesCents > 0
      ? {
          fixa: (totalsByType.fixa / totalExpensesCents) * 100,
          variavel: (totalsByType.variavel / totalExpensesCents) * 100,
          ocasional: (totalsByType.ocasional / totalExpensesCents) * 100,
        }
      : { fixa: 0, variavel: 0, ocasional: 0 };

  return { totalExpensesCents, balanceCents, savingsRatePercent, totalsByType, percentByType };
}

/** Resumo de um ano de amortização de um crédito (agregado a partir da tabela mensal). */
export type LoanYearSummary = {
  year: number;
  paidCents: number;
  interestCents: number;
  principalCents: number;
  remainingBalanceCents: number;
};

/**
 * Agrega a tabela de amortização mensal de `calculateLoanInstallment` em
 * linhas anuais (soma de prestações/juros/capital pago em cada ano, e o
 * saldo em dívida no último mês de cada ano) — para uma tabela resumida e
 * um gráfico juros vs. capital ano a ano na ferramenta de Crédito, sem
 * duplicar a lógica de amortização já existente.
 */
export function summarizeLoanScheduleByYear(schedule: LoanInstallmentRow[]): LoanYearSummary[] {
  const years: LoanYearSummary[] = [];
  schedule.forEach((row, index) => {
    const yearIndex = Math.floor(index / 12);
    const existing = years[yearIndex];
    if (existing === undefined) {
      years[yearIndex] = {
        year: yearIndex + 1,
        paidCents: row.paymentCents,
        interestCents: row.interestCents,
        principalCents: row.principalCents,
        remainingBalanceCents: row.remainingBalanceCents,
      };
    } else {
      existing.paidCents += row.paymentCents;
      existing.interestCents += row.interestCents;
      existing.principalCents += row.principalCents;
      existing.remainingBalanceCents = row.remainingBalanceCents;
    }
  });
  return years;
}
