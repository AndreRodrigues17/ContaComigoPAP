/**
 * Sessões: ao entrar, o navegador recebe um código aleatório num cookie e
 * envia-o em cada pedido. A base de dados só guarda o hash desse código.
 */
import { createHash, randomBytes } from "node:crypto";
import type { CookieOptions, Request, Response } from "express";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { baseDeDados } from "./baseDeDados.ts";
import { configuracao } from "./configuracao.ts";
import { ErroPedido } from "./erros.ts";

const COOKIE = "contacomigo_sessao";
const DIAS = 30;

const OPCOES_COOKIE: CookieOptions = {
  // O JavaScript da página não consegue ler o cookie.
  httpOnly: true,
  // Os outros sites não conseguem fazer pedidos em nome de quem tem sessão.
  sameSite: "lax",
  // No ar, só vai por HTTPS.
  secure: configuracao.noAr,
  path: "/",
};

/** Os dados da conta que o site recebe. O hash da palavra-passe nunca sai daqui. */
export type Conta = {
  nomeUtilizador: string;
  nome: string;
  percursoId: string | null;
};

export type ContaComId = { id: number; conta: Conta };

function lerCodigo(pedido: Request): string | null {
  for (const parte of (pedido.headers.cookie ?? "").split(";")) {
    const [nome, valor] = parte.trim().split("=");
    if (nome === COOKIE && valor !== undefined && valor !== "") return valor;
  }
  return null;
}

function hashDoCodigo(codigo: string): string {
  return createHash("sha256").update(codigo).digest("hex");
}

/** Cria uma sessão nova, e fecha a que este navegador tivesse. */
export async function iniciarSessao(pedido: Request, resposta: Response, utilizadorId: number): Promise<void> {
  const anterior = lerCodigo(pedido);
  await baseDeDados.execute<ResultSetHeader>(
    "DELETE FROM sessoes WHERE codigo_hash = ? OR expira_em <= UTC_TIMESTAMP()",
    [anterior === null ? "" : hashDoCodigo(anterior)],
  );

  const codigo = randomBytes(32).toString("base64url");
  await baseDeDados.execute<ResultSetHeader>(
    `INSERT INTO sessoes (codigo_hash, utilizador_id, expira_em)
     VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL ${DIAS} DAY)`,
    [hashDoCodigo(codigo), utilizadorId],
  );
  resposta.cookie(COOKIE, codigo, { ...OPCOES_COOKIE, maxAge: DIAS * 24 * 60 * 60 * 1000 });
}

export async function terminarSessao(pedido: Request, resposta: Response): Promise<void> {
  const codigo = lerCodigo(pedido);
  if (codigo !== null) {
    await baseDeDados.execute<ResultSetHeader>("DELETE FROM sessoes WHERE codigo_hash = ?", [hashDoCodigo(codigo)]);
  }
  esquecerCookie(resposta);
}

export function esquecerCookie(resposta: Response): void {
  resposta.clearCookie(COOKIE, OPCOES_COOKIE);
}

/** A conta de quem fez o pedido, ou `null` se não tiver sessão iniciada. */
export async function lerConta(pedido: Request): Promise<ContaComId | null> {
  const codigo = lerCodigo(pedido);
  if (codigo === null) return null;
  const [linhas] = await baseDeDados.execute<RowDataPacket[]>(
    `SELECT u.id, u.nome_utilizador, u.nome, u.percurso_id
     FROM sessoes s
     JOIN utilizadores u ON u.id = s.utilizador_id
     WHERE s.codigo_hash = ? AND s.expira_em > UTC_TIMESTAMP()`,
    [hashDoCodigo(codigo)],
  );
  const linha = linhas[0];
  if (linha === undefined) return null;
  return {
    id: linha.id,
    conta: { nomeUtilizador: linha.nome_utilizador, nome: linha.nome, percursoId: linha.percurso_id },
  };
}

/** Igual a `lerConta`, mas recusa o pedido se não houver sessão. */
export async function exigirConta(pedido: Request): Promise<ContaComId> {
  const conta = await lerConta(pedido);
  if (conta === null) throw new ErroPedido(401, "A tua sessão terminou. Entra outra vez.");
  return conta;
}
