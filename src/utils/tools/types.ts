/**
 * Tipos partilhados pelas funções de cálculo dos simuladores (Fase 7).
 * Cada simulador tem os seus próprios tipos de `Inputs` (valores em texto,
 * tal como vêm do formulário) e `Result`, mas todos devolvem o mesmo tipo
 * de resultado: ou um resultado calculado, ou um mapa de erros por campo
 * (nunca `NaN`/`Infinity`, nunca um resultado calculado a partir de dados
 * inválidos).
 */

/** Mapa de mensagens de erro por campo do formulário de um simulador. */
export type FieldErrors<TInputs> = Partial<Record<keyof TInputs, string>>;

/** Resultado da validação + cálculo de um simulador: ou o resultado, ou os erros. */
export type CalculationOutcome<TInputs, TResult> =
  | { ok: true; result: TResult }
  | { ok: false; errors: FieldErrors<TInputs> };
