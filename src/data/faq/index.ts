/**
 * Base de perguntas frequentes do Assistente (Fase 11).
 *
 * Cada categoria vive no seu ficheiro; este agregador junta tudo numa
 * única lista (a ordem entre categorias é só para leitura humana — o
 * matching é indiferente à ordem). Para acrescentar uma pergunta nova,
 * basta editar o ficheiro da categoria: nada disto é gerado nem vem de
 * IA — todas as respostas são escritas à mão.
 */
import type { FaqCategory, FaqEntry } from "../../types";
import { aboutFaq } from "./about";
import { bankingFaq } from "./banking";
import { basicsFaq } from "./basics";
import { budgetFaq } from "./budget";
import { creditFaq } from "./credit";
import { housingRetirementFaq } from "./housing-retirement";
import { interestInflationFaq } from "./interest-inflation";
import { investingFaq } from "./investing";
import { platformFaq } from "./platform";
import { securityFaq } from "./security";
import { taxesInsuranceFaq } from "./taxes-insurance";

/** Ordem estável das categorias (para a navegação de sugestões). */
export const FAQ_CATEGORY_ORDER: FaqCategory[] = [
  "basics",
  "budget",
  "banking",
  "interest-inflation",
  "credit",
  "taxes-insurance",
  "housing-retirement",
  "investing",
  "security",
  "platform",
  "about",
];

/** Etiquetas legíveis das categorias, em pt-PT. */
export const FAQ_CATEGORY_LABELS: Record<FaqCategory, string> = {
  basics: "Conceitos básicos",
  budget: "Orçamento e gestão",
  banking: "Bancos e cartões",
  "interest-inflation": "Juros e inflação",
  credit: "Crédito e dívida",
  "taxes-insurance": "Impostos e seguros",
  "housing-retirement": "Habitação e reforma",
  investing: "Investimento",
  security: "Segurança",
  platform: "Usar a plataforma",
  about: "Sobre o projeto",
};

/** Todas as entradas da base, por ordem de categoria. */
export const FAQ_ENTRIES: FaqEntry[] = [
  ...basicsFaq,
  ...budgetFaq,
  ...bankingFaq,
  ...interestInflationFaq,
  ...creditFaq,
  ...taxesInsuranceFaq,
  ...housingRetirementFaq,
  ...investingFaq,
  ...securityFaq,
  ...platformFaq,
  ...aboutFaq,
];

/** Entradas populares (para as sugestões iniciais). */
export const POPULAR_ENTRIES: FaqEntry[] = FAQ_ENTRIES.filter((e) => e.popular);
