/** Endereços das contas: criar, entrar, sair, alterar e apagar. */
import { Router } from "express";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { baseDeDados } from "./baseDeDados.ts";
import { ErroPedido } from "./erros.ts";
import { confirmarPalavraPasse, criarHash } from "./palavraPasse.ts";
import { esquecerCookie, exigirConta, iniciarSessao, lerConta, terminarSessao } from "./sessoes.ts";
import type { Conta } from "./sessoes.ts";
import { contarTentativa, limparTentativas } from "./tentativas.ts";
import { lerCorpo, validarNome, validarNomeUtilizador, validarPalavraPasse, validarPercurso } from "./validacao.ts";

export const contas = Router();

/** Usado quando a conta não existe, para a resposta demorar o mesmo tempo. */
const HASH_DE_NINGUEM = await criarHash("ninguém");

function eNomeRepetido(erro: unknown): boolean {
  return typeof erro === "object" && erro !== null && "code" in erro && erro.code === "ER_DUP_ENTRY";
}

/** Criar conta. Fica logo com a sessão iniciada. */
contas.post("/contas", async (pedido, resposta) => {
  const corpo = lerCorpo(pedido.body);
  const conta: Conta = {
    nome: validarNome(corpo.nome),
    nomeUtilizador: validarNomeUtilizador(corpo.nomeUtilizador),
    percursoId: validarPercurso(corpo.percursoId),
  };
  const hash = await criarHash(validarPalavraPasse(corpo.palavraPasse));

  let utilizadorId: number;
  try {
    const [resultado] = await baseDeDados.execute<ResultSetHeader>(
      "INSERT INTO utilizadores (nome_utilizador, palavra_passe_hash, nome, percurso_id) VALUES (?, ?, ?, ?)",
      [conta.nomeUtilizador, hash, conta.nome, conta.percursoId],
    );
    utilizadorId = resultado.insertId;
  } catch (erro) {
    if (!eNomeRepetido(erro)) throw erro;
    throw new ErroPedido(409, "Esse nome de utilizador já existe. Escolhe outro.", "nomeUtilizador");
  }

  await iniciarSessao(pedido, resposta, utilizadorId);
  resposta.status(201).json({ conta });
});

/** Entrar. */
contas.post("/sessao", async (pedido, resposta) => {
  const { nomeUtilizador, palavraPasse } = lerCorpo(pedido.body);
  if (typeof nomeUtilizador !== "string" || nomeUtilizador === "" || nomeUtilizador.length > 30) {
    throw new ErroPedido(400, "Escreve o teu nome de utilizador.", "nomeUtilizador");
  }
  if (typeof palavraPasse !== "string" || palavraPasse === "" || palavraPasse.length > 200) {
    throw new ErroPedido(400, "Escreve a tua palavra-passe.", "palavraPasse");
  }

  const chave = `${nomeUtilizador.toLowerCase()} ${pedido.ip}`;
  contarTentativa(chave);

  const [linhas] = await baseDeDados.execute<RowDataPacket[]>(
    "SELECT id, nome_utilizador, palavra_passe_hash, nome, percurso_id FROM utilizadores WHERE nome_utilizador = ?",
    [nomeUtilizador],
  );
  const linha = linhas[0];
  const certa = await confirmarPalavraPasse(palavraPasse, linha?.palavra_passe_hash ?? HASH_DE_NINGUEM);
  if (linha === undefined || !certa) {
    // Não diz qual dos dois está errado, para não revelar que contas existem.
    throw new ErroPedido(401, "O nome de utilizador ou a palavra-passe não estão certos.");
  }

  limparTentativas(chave);
  await iniciarSessao(pedido, resposta, linha.id);
  const conta: Conta = { nomeUtilizador: linha.nome_utilizador, nome: linha.nome, percursoId: linha.percurso_id };
  resposta.json({ conta });
});

/** Quem tem a sessão iniciada neste navegador (`null` se ninguém tiver). */
contas.get("/sessao", async (pedido, resposta) => {
  const encontrada = await lerConta(pedido);
  resposta.json({ conta: encontrada?.conta ?? null });
});

/** Sair. */
contas.delete("/sessao", async (pedido, resposta) => {
  await terminarSessao(pedido, resposta);
  resposta.status(204).end();
});

/** Mudar o nome e o percurso. */
contas.patch("/conta", async (pedido, resposta) => {
  const { id, conta } = await exigirConta(pedido);
  const corpo = lerCorpo(pedido.body);
  const nome = validarNome(corpo.nome);
  const percursoId = corpo.percursoId === null ? null : validarPercurso(corpo.percursoId);
  await baseDeDados.execute<ResultSetHeader>(
    "UPDATE utilizadores SET nome = ?, percurso_id = ?, atualizado_em = UTC_TIMESTAMP() WHERE id = ?",
    [nome, percursoId, id],
  );
  resposta.json({ conta: { ...conta, nome, percursoId } });
});

/** Apagar a conta. O MySQL apaga os dados dela em todas as tabelas. */
contas.delete("/conta", async (pedido, resposta) => {
  const { id } = await exigirConta(pedido);
  await baseDeDados.execute<ResultSetHeader>("DELETE FROM utilizadores WHERE id = ?", [id]);
  esquecerCookie(resposta);
  resposta.status(204).end();
});
