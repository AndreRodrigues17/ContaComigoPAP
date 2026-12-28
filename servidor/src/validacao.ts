/** Regras dos dados da conta. O site também as verifica, mas é aqui que contam. */
import { ErroPedido } from "./erros.ts";

/** Os ids dos percursos, iguais aos de `src/data/courses.ts` do site. */
const PERCURSOS = [
  "terceiro-ano",
  "quarto-ano",
  "quinto-ano",
  "sexto-ano",
  "setimo-ano",
  "oitavo-ano",
  "nono-ano",
  "decimo-ano",
  "decimo-primeiro-ano",
  "decimo-segundo-ano",
  "adultos",
];

export function lerCorpo(corpo: unknown): Record<string, unknown> {
  if (typeof corpo !== "object" || corpo === null || Array.isArray(corpo)) {
    throw new ErroPedido(400, "O pedido não é válido.");
  }
  return corpo as Record<string, unknown>;
}

export function validarNomeUtilizador(valor: unknown): string {
  if (typeof valor !== "string" || !/^[A-Za-z0-9._-]{3,30}$/.test(valor)) {
    throw new ErroPedido(
      400,
      "O nome de utilizador tem de ter 3 a 30 caracteres: letras sem acentos, números, ponto, hífen ou _.",
      "nomeUtilizador",
    );
  }
  return valor;
}

export function validarPalavraPasse(valor: unknown): string {
  if (typeof valor !== "string" || valor.length < 8) {
    throw new ErroPedido(400, "A palavra-passe tem de ter pelo menos 8 caracteres.", "palavraPasse");
  }
  if (valor.length > 200) {
    throw new ErroPedido(400, "A palavra-passe não pode ter mais de 200 caracteres.", "palavraPasse");
  }
  return valor;
}

export function validarNome(valor: unknown): string {
  const nome = typeof valor === "string" && valor.isWellFormed() ? valor.trim() : "";
  if (nome === "") throw new ErroPedido(400, "Escreve um nome (não pode ficar em branco).", "nome");
  if (nome.length > 30) throw new ErroPedido(400, "O nome não pode ter mais de 30 caracteres.", "nome");
  return nome;
}

export function validarPercurso(valor: unknown): string {
  if (typeof valor !== "string" || !PERCURSOS.includes(valor)) {
    throw new ErroPedido(400, "Escolhe um percurso.", "percursoId");
  }
  return valor;
}
