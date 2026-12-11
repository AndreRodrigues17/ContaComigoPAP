import "../../styles/Estilo-campos-dinheiro/EuroInput.css";

type EuroInputProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  errorMessage?: string;
  placeholder?: string;
  disabled?: boolean;
};

/**
 * Campo de texto para introduzir um valor em euros (ex.: "2,50").
 * Mostra mensagens de erro associadas via `aria-describedby` e `aria-invalid`,
 * sem depender só da cor para comunicar o problema.
 */
export function EuroInput({ id, label, value, onChange, errorMessage, placeholder, disabled }: EuroInputProps) {
  const hasError = errorMessage !== undefined && errorMessage !== "";
  const errorId = `${id}-erro`;

  return (
    <div className="euro-input">
      <label className="euro-input__label" htmlFor={id}>
        {label}
      </label>
      <div className="euro-input__field">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={`euro-input__control ${hasError ? "euro-input__control--error" : ""}`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
        />
        <span className="euro-input__suffix" aria-hidden="true">
          €
        </span>
      </div>
      {hasError && (
        <p className="euro-input__error" id={errorId} role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
