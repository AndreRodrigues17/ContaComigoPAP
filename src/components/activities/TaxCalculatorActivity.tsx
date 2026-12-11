import { useState } from "react";
import type { TaxCalculatorActivityConfig } from "../../types";
import { calculateProgressiveTax, calculateVat } from "../../utils/financialMath";
import { formatCents, formatPercent, parseEurosToCents } from "../../utils/money";
import { EuroInput } from "../money/EuroInput";
import "../../styles/Estilo-atividades/TaxCalculatorActivity.css";

type TaxCalculatorActivityProps = {
  config: TaxCalculatorActivityConfig;
  completed: boolean;
  onComplete: (done: boolean) => void;
};

/**
 * Duas partes: calcular o IVA de uma compra e calcular o IRS de um
 * rendimento com escalões fictícios simplificados (conceito de taxa
 * marginal — só a parte do rendimento em cada escalão paga a respetiva taxa).
 * Fica concluída quando as duas partes estiverem corretas.
 */
export function TaxCalculatorActivity({ config, completed, onComplete }: TaxCalculatorActivityProps) {
  const [vatGuess, setVatGuess] = useState("");
  const [vatError, setVatError] = useState<string | undefined>(undefined);
  const [vatRevealed, setVatRevealed] = useState(false);
  const [vatCorrect, setVatCorrect] = useState(false);

  const [irsGuess, setIrsGuess] = useState("");
  const [irsError, setIrsError] = useState<string | undefined>(undefined);
  const [irsRevealed, setIrsRevealed] = useState(false);
  const [irsCorrect, setIrsCorrect] = useState(false);

  const { vatAmountCents, finalPriceCents } = calculateVat(config.vat.priceWithoutVatCents, config.vat.vatRatePercent);
  const { totalTaxCents, breakdown, effectiveRatePercent } = calculateProgressiveTax(
    config.irs.incomeCents,
    config.irs.brackets,
  );

  const checkDone = (vatOk: boolean, irsOk: boolean): void => {
    if (vatOk && irsOk) onComplete(true);
  };

  const handleCalculateVat = (): void => {
    const parsedCents = parseEurosToCents(vatGuess);
    if (parsedCents === null) {
      setVatError("Escreve um valor maior ou igual a zero, por exemplo 23 ou 23,00.");
      return;
    }
    setVatError(undefined);
    setVatRevealed(true);
    const isCorrect = parsedCents === vatAmountCents;
    setVatCorrect(isCorrect);
    checkDone(isCorrect, irsCorrect);
  };

  const handleCalculateIrs = (): void => {
    const parsedCents = parseEurosToCents(irsGuess);
    if (parsedCents === null) {
      setIrsError("Escreve um valor maior ou igual a zero, por exemplo 1500 ou 1500,00.");
      return;
    }
    setIrsError(undefined);
    setIrsRevealed(true);
    const isCorrect = parsedCents === totalTaxCents;
    setIrsCorrect(isCorrect);
    checkDone(vatCorrect, isCorrect);
  };

  return (
    <div className="tax-calculator-activity">
      <section className="tax-calculator-activity__part" aria-labelledby="iva-title">
        <h4 id="iva-title" className="tax-calculator-activity__part-title">
          Parte 1 — Calcular o IVA
        </h4>
        <p className="tax-calculator-activity__scenario">
          {config.vat.productLabel}: preço sem IVA {formatCents(config.vat.priceWithoutVatCents)}, taxa de IVA{" "}
          {formatPercent(config.vat.vatRatePercent)}.
        </p>

        {!completed && !vatRevealed && (
          <div className="tax-calculator-activity__guess">
            <EuroInput
              id="valor-iva"
              label="Quanto é o valor do IVA?"
              value={vatGuess}
              onChange={(value) => {
                setVatGuess(value);
                setVatError(undefined);
              }}
              placeholder="0,00"
              errorMessage={vatError}
            />
            <button type="button" className="btn btn--primary" onClick={handleCalculateVat}>
              Calcular
            </button>
          </div>
        )}

        {(vatRevealed || completed) && (
          <div aria-live="polite">
            <p
              className={`tax-calculator-activity__feedback ${
                vatCorrect || completed
                  ? "tax-calculator-activity__feedback--ok"
                  : "tax-calculator-activity__feedback--retry"
              }`}
            >
              {vatCorrect || completed
                ? `Certo! O IVA é ${formatCents(vatAmountCents)} e o preço final é ${formatCents(finalPriceCents)}.`
                : "Ainda não é esse valor. Lembra-te: IVA = preço sem IVA × taxa."}
            </p>
            {!completed && !vatCorrect && (
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => {
                  setVatRevealed(false);
                  setVatCorrect(false);
                }}
              >
                Tentar outra vez
              </button>
            )}
          </div>
        )}
      </section>

      <section className="tax-calculator-activity__part" aria-labelledby="irs-title">
        <h4 id="irs-title" className="tax-calculator-activity__part-title">
          Parte 2 — Calcular o IRS por escalões
        </h4>
        <p className="tax-calculator-activity__scenario">
          {config.irs.incomeLabel}: rendimento anual {formatCents(config.irs.incomeCents)}.
        </p>

        <table className="tax-calculator-activity__brackets">
          <caption className="visually-hidden">Escalões de IRS fictícios usados neste exemplo</caption>
          <thead>
            <tr>
              <th scope="col">Escalão</th>
              <th scope="col">Até</th>
              <th scope="col">Taxa</th>
            </tr>
          </thead>
          <tbody>
            {config.irs.brackets.map((bracket, index) => (
              <tr key={index}>
                <td>{index + 1}.º</td>
                <td>{bracket.upToCents === null ? "sem limite" : formatCents(bracket.upToCents)}</td>
                <td>{formatPercent(bracket.ratePercent)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {!completed && !irsRevealed && (
          <div className="tax-calculator-activity__guess">
            <EuroInput
              id="valor-irs"
              label="Quanto imposto (IRS) achas que é pago no total?"
              value={irsGuess}
              onChange={(value) => {
                setIrsGuess(value);
                setIrsError(undefined);
              }}
              placeholder="0,00"
              errorMessage={irsError}
            />
            <button type="button" className="btn btn--primary" onClick={handleCalculateIrs}>
              Calcular
            </button>
          </div>
        )}

        {(irsRevealed || completed) && (
          <div aria-live="polite">
            <p
              className={`tax-calculator-activity__feedback ${
                irsCorrect || completed
                  ? "tax-calculator-activity__feedback--ok"
                  : "tax-calculator-activity__feedback--retry"
              }`}
            >
              {irsCorrect || completed
                ? `Certo! O total de IRS é ${formatCents(totalTaxCents)} (taxa efetiva de ${formatPercent(effectiveRatePercent)}).`
                : "Ainda não é esse valor. Vê o passo a passo por escalão abaixo, e tenta de novo."}
            </p>

            <table className="tax-calculator-activity__table">
              <caption className="visually-hidden">Cálculo do IRS passo a passo, por escalão</caption>
              <thead>
                <tr>
                  <th scope="col">Escalão</th>
                  <th scope="col">Rendimento neste escalão</th>
                  <th scope="col">Taxa</th>
                  <th scope="col">Imposto</th>
                </tr>
              </thead>
              <tbody>
                {breakdown.map((row) => (
                  <tr key={row.bracketIndex}>
                    <td>{row.bracketIndex + 1}.º</td>
                    <td>{formatCents(row.taxableAmountCents)}</td>
                    <td>{formatPercent(row.ratePercent)}</td>
                    <td>{formatCents(row.taxCents)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {!completed && !irsCorrect && (
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => {
                  setIrsRevealed(false);
                  setIrsCorrect(false);
                }}
              >
                Tentar outra vez
              </button>
            )}
          </div>
        )}
      </section>

      <p className="tax-calculator-activity__note">
        Nota: os escalões e taxas usados são fictícios e simplificados, apenas para fins educativos — podem não
        corresponder aos valores em vigor.
      </p>
    </div>
  );
}
