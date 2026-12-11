import { PROFILE_NAME_MAX_LENGTH } from "../hooks/useProfile";

/**
 * Valida o nome do perfil (1 a 30 caracteres, não vazio nem só espaços).
 * Função pura, separada do componente `ProfileForm` (para não misturar
 * lógica de validação com JSX, e para o react-refresh não se queixar de um
 * ficheiro de componente a exportar também uma função utilitária).
 * Devolve a mensagem de erro, ou `null` se o nome for válido.
 */
export function validateProfileName(name: string): string | null {
  const trimmed = name.trim();
  if (trimmed.length === 0) return "Escreve um nome (não pode ficar em branco).";
  if (trimmed.length > PROFILE_NAME_MAX_LENGTH) {
    return `O nome não pode ter mais de ${PROFILE_NAME_MAX_LENGTH} caracteres.`;
  }
  return null;
}
