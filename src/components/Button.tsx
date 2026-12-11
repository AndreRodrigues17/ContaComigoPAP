import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import "../styles/Estilo-elementos-interface/Button.css";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  /** Variante visual do botão. */
  variant?: ButtonVariant;
  /** Tamanho do botão. */
  size?: ButtonSize;
  /** Se definido, o botão comporta-se como ligação interna (sem recarregar). */
  to?: string;
  /** Tipo do botão quando usado como <button>. */
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

/**
 * Botão reutilizável do ContaComigo.
 * Renderiza um <Link> interno quando recebe `to`, senão um <button>.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  type = "button",
  disabled = false,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const className = `btn btn--${variant} btn--${size}`;

  if (to !== undefined && !disabled) {
    return (
      <Link to={to} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={className}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
