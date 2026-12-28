import { useId, type ComponentProps } from "react";
import "../../styles/Estilo-conta/ProfileForm.css";
import "../../styles/Estilo-conta/AuthForm.css";

type AuthFieldProps = Omit<ComponentProps<"input">, "id" | "onChange" | "className"> & {
  label: string;
  hint?: string;
  error?: string;
  onValueChange: (value: string) => void;
};

/** Campo de texto dos formulários de entrar e criar conta, com ajuda e erro. */
export function AuthField({ label, hint, error, onValueChange, ...input }: AuthFieldProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint !== undefined && hintId, error !== undefined && errorId].filter(Boolean).join(" ");

  return (
    <div className="profile-form__field">
      <label className="profile-form__label" htmlFor={id}>
        {label}
      </label>
      <input
        {...input}
        id={id}
        className={`profile-form__input ${error !== undefined ? "profile-form__input--error" : ""}`}
        onChange={(event) => onValueChange(event.target.value)}
        aria-invalid={error !== undefined}
        aria-describedby={describedBy === "" ? undefined : describedBy}
      />
      {hint !== undefined && (
        <p className="auth-form__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error !== undefined && (
        <p className="profile-form__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
