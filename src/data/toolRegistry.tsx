import type { ComponentType } from "react";
import { SavingsSimulator } from "../components/tools/simulators/SavingsSimulator";
import { SimpleInterestSimulator } from "../components/tools/simulators/SimpleInterestSimulator";
import { CompoundInterestSimulator } from "../components/tools/simulators/CompoundInterestSimulator";
import { InflationSimulator } from "../components/tools/simulators/InflationSimulator";
import { BudgetSimulator } from "../components/tools/simulators/BudgetSimulator";
import { CreditSimulator } from "../components/tools/simulators/CreditSimulator";
import { InvestmentSimulator } from "../components/tools/simulators/InvestmentSimulator";

/**
 * Regista o componente de cada simulador pelo seu `toolId` (o mesmo `id`
 * usado em `src/data/tools.ts` e na rota `/ferramentas/:toolId`).
 * A página `ToolPage` só precisa de consultar este mapa — para acrescentar
 * um simulador no futuro basta criar o componente e adicionar aqui uma
 * entrada, sem tocar em `ToolPage` nem duplicar lógica de rota.
 */
export const TOOL_COMPONENTS: Record<string, ComponentType> = {
  poupanca: SavingsSimulator,
  "juros-simples": SimpleInterestSimulator,
  "juros-compostos": CompoundInterestSimulator,
  inflacao: InflationSimulator,
  orcamento: BudgetSimulator,
  credito: CreditSimulator,
  investimento: InvestmentSimulator,
};

/** Devolve o componente do simulador associado a um `toolId`, se existir. */
export function getToolComponent(toolId: string): ComponentType | undefined {
  return TOOL_COMPONENTS[toolId];
}
