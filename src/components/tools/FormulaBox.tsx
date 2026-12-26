import type { ReactNode } from "react";
import { keepNumbersTogether } from "../../utils/keepNumbersTogether";
import "../../styles/Estilo-formula-ferramentas/FormulaBox.css";

type FormulaBoxProps = {
  /** A fórmula em texto simples (ex.: "Juros = Capital × Taxa × Anos"). */
  formula: string;
  /** Um pequeno exemplo numérico já calculado, para tornar a fórmula concreta. */
  example: ReactNode;
};

/**
 * Secção "Como se calcula": mostra a fórmula usada pelo simulador e um
 * exemplo numérico simples com os valores atuais do formulário.
 */
export function FormulaBox({ formula, example }: FormulaBoxProps) {
  return (
    <section className="formula-box" aria-labelledby="formula-box-title">
      <h3 className="formula-box__title" id="formula-box-title">
        Como se calcula
      </h3>
      <p className="formula-box__formula">{formula}</p>
      <p className="formula-box__example">{typeof example === "string" ? keepNumbersTogether(example) : example}</p>
    </section>
  );
}
