import "../../styles/Estilo-campos-numericos/NumberField.css";

type NumberFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  /** Unidade mostrada junto ao campo (ex.: "€", "%", "anos", "meses"). */
  unit?: string;
  /** Texto de apoio, mostrado por baixo do campo (ex.: intervalo aceite). */
  helpText?: string;
  errorMessage?: string;
  placeholder?: string;
  disabled?: boolean;
};

/**
 * Campo de texto genérico para introduzir um número (percentagem, anos,
 * meses, ou um valor sem unidade monetária). Para valores em euros, os
 * componentes de atividade continuam a usar `EuroInput`; este campo serve
 * as equivalente genérico para os simuladores da página Ferramentas, que
 * também precisam de percentagens e prazos, sem duplicar a mesma estrutura
 * em cada simulador.
 */
export function NumberField({
  id,
  label,
  value,
  onChange,
  unit,
  helpText,
  errorMessage,
  placeholder,
  disabled,
}: NumberFieldProps) {
  const hasError = errorMessage !== undefined && errorMessage !== "";
  const errorId = `${id}-erro`;
  const helpId = `${id}-ajuda`;
  const describedBy = [hasError ? errorId : null, helpText !== undefined ? helpId : null]
    .filter((value): value is string => value !== null)
    .join(" ");

  return (
    <div className="number-field">
      <label className="number-field__label" htmlFor={id}>
        {label}
      </label>
      <div className="number-field__field">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={`number-field__control ${hasError ? "number-field__control--error" : ""}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={describedBy === "" ? undefined : describedBy}
        />
        {unit !== undefined && (
          <span className="number-field__suffix" aria-hidden="true">
            {unit}
          </span>
        )}
      </div>
      {helpText !== undefined && (
        <p className="number-field__help" id={helpId}>
          {helpText}
        </p>
      )}
      {hasError && (
        <p className="number-field__error" id={errorId} role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
