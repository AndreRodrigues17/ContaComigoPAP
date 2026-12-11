import type { Activity } from "../types";
import { ClassifyActivity } from "./activities/ClassifyActivity";
import { CoinsActivity } from "./activities/CoinsActivity";
import { PiggyBankActivity } from "./activities/PiggyBankActivity";
import { BudgetChoiceActivity } from "./activities/BudgetChoiceActivity";
import { SplitAllowanceActivity } from "./activities/SplitAllowanceActivity";
import { PriorityOrderActivity } from "./activities/PriorityOrderActivity";
import { BalanceActivity } from "./activities/BalanceActivity";
import { BudgetPlannerActivity } from "./activities/BudgetPlannerActivity";
import { SavingsGoalActivity } from "./activities/SavingsGoalActivity";
import { CompareOffersActivity } from "./activities/CompareOffersActivity";
import { MatchPairsActivity } from "./activities/MatchPairsActivity";
import { SimpleInterestActivity } from "./activities/SimpleInterestActivity";
import { PriceChangeActivity } from "./activities/PriceChangeActivity";
import { InstallmentsActivity } from "./activities/InstallmentsActivity";
import { GoalsPlanActivity } from "./activities/GoalsPlanActivity";
import { PayslipActivity } from "./activities/PayslipActivity";
import { CompoundInterestActivity } from "./activities/CompoundInterestActivity";
import { LoanSimulatorActivity } from "./activities/LoanSimulatorActivity";
import { TaxCalculatorActivity } from "./activities/TaxCalculatorActivity";
import { RiskClassifyActivity } from "./activities/RiskClassifyActivity";
import { DiversificationActivity } from "./activities/DiversificationActivity";
import { DebtStrategyActivity } from "./activities/DebtStrategyActivity";
import { RentVsBuyActivity } from "./activities/RentVsBuyActivity";
import { RetirementSimActivity } from "./activities/RetirementSimActivity";
import { FeesImpactActivity } from "./activities/FeesImpactActivity";
import "../styles/Estilo-atividades/ActivityCard.css";

type ActivityCardProps = {
  activity: Activity;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Contentor comum a todas as atividades: título, instruções e estado.
 * Escolhe o componente certo conforme `activity.type` (união discriminada).
 */
export function ActivityCard({ activity, completed, onComplete }: ActivityCardProps) {
  return (
    <div className={`activity-card ${completed ? "activity-card--completed" : ""}`}>
      <div className="activity-card__header">
        <h3 className="activity-card__title">{activity.title}</h3>
        {completed && (
          <span className="badge badge--available">
            <span aria-hidden="true">✓</span> Concluída
          </span>
        )}
      </div>
      <p className="activity-card__instructions">{activity.instructions}</p>

      <div className="activity-card__body">
        {activity.type === "classify" && (
          <ClassifyActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "coins" && (
          <CoinsActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "piggy-bank" && (
          <PiggyBankActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "budget-choice" && (
          <BudgetChoiceActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "split-allowance" && (
          <SplitAllowanceActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "priority-order" && (
          <PriorityOrderActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "balance" && (
          <BalanceActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "budget-planner" && (
          <BudgetPlannerActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "savings-goal" && (
          <SavingsGoalActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "compare-offers" && (
          <CompareOffersActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "match-pairs" && (
          <MatchPairsActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "simple-interest" && (
          <SimpleInterestActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "price-change" && (
          <PriceChangeActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "installments" && (
          <InstallmentsActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "goals-plan" && (
          <GoalsPlanActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "payslip" && (
          <PayslipActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "compound-interest" && (
          <CompoundInterestActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "loan-simulator" && (
          <LoanSimulatorActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "tax-calculator" && (
          <TaxCalculatorActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "risk-classify" && (
          <RiskClassifyActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "diversification" && (
          <DiversificationActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "debt-strategy" && (
          <DebtStrategyActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "rent-vs-buy" && (
          <RentVsBuyActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "retirement-sim" && (
          <RetirementSimActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
        {activity.type === "fees-impact" && (
          <FeesImpactActivity config={activity.config} completed={completed} onComplete={onComplete} />
        )}
      </div>
    </div>
  );
}
