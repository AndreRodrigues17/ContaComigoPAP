/**
 * Progresso da conta: aulas, atividades, respostas, dias, simuladores e
 * medalhas. O site envia o que mudou, o servidor junta-o ao que já estava
 * guardado e devolve tudo. Enviar o mesmo duas vezes não muda nada.
 */
import { Router } from "express";
import type { PoolConnection, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import { baseDeDados } from "./baseDeDados.ts";
import { ErroPedido } from "./erros.ts";
import { exigirConta } from "./sessoes.ts";
import { lerCorpo } from "./validacao.ts";
import { validarProgresso } from "./validacaoProgresso.ts";
import type { Aula, Progresso } from "./validacaoProgresso.ts";

export const progresso = Router();

progresso.post("/progresso", async (pedido, resposta) => {
  const { id, conta } = await exigirConta(pedido);
  const corpo = lerCorpo(pedido.body);
  // Se entretanto entrou outra pessoa neste navegador, os dados não são desta conta.
  if (corpo.nomeUtilizador !== conta.nomeUtilizador) {
    throw new ErroPedido(409, "Este progresso é de outra conta.");
  }
  const { reiniciar, ...novo } = validarProgresso(corpo);

  const ligacao = await baseDeDados.getConnection();
  try {
    // Ou fica tudo guardado, ou nada.
    await ligacao.beginTransaction();
    // Dois pedidos da mesma conta ao mesmo tempo: o segundo espera aqui.
    const [contas] = await ligacao.execute<RowDataPacket[]>("SELECT id FROM utilizadores WHERE id = ? FOR UPDATE", [id]);
    if (contas.length === 0) throw new ErroPedido(401, "A tua sessão terminou. Entra outra vez.");

    for (const percursoId of reiniciar) {
      await ligacao.execute<ResultSetHeader>("DELETE FROM aulas WHERE utilizador_id = ? AND percurso_id = ?", [
        id,
        percursoId,
      ]);
    }
    await guardarProgresso(ligacao, id, novo);
    const tudo = await lerProgresso(ligacao, id);
    await ligacao.commit();
    resposta.json(tudo);
  } catch (erro) {
    await ligacao.rollback();
    throw erro;
  } finally {
    ligacao.release();
  }
});

/** Insere várias linhas de uma vez. O mysql2 troca o `?` pelas linhas, já protegidas contra injeção de SQL. */
async function inserir(ligacao: PoolConnection, sql: string, linhas: unknown[][]): Promise<void> {
  if (linhas.length > 0) await ligacao.query<ResultSetHeader>(sql, [linhas]);
}

async function guardarProgresso(ligacao: PoolConnection, id: number, novo: Progresso): Promise<void> {
  // Uma aula concluída não volta atrás, e fica a data mais antiga.
  await inserir(
    ligacao,
    `INSERT INTO aulas (utilizador_id, percurso_id, aula_id, concluida, concluida_em) VALUES ? AS nova
     ON DUPLICATE KEY UPDATE
       concluida = aulas.concluida OR nova.concluida,
       concluida_em = COALESCE(LEAST(aulas.concluida_em, nova.concluida_em), aulas.concluida_em, nova.concluida_em)`,
    novo.aulas.map((aula) => [id, aula.percursoId, aula.aulaId, aula.concluida, aula.concluidaEm]),
  );
  await inserir(
    ligacao,
    `INSERT INTO atividades (utilizador_id, percurso_id, aula_id, atividade_id, concluida) VALUES ? AS nova
     ON DUPLICATE KEY UPDATE concluida = atividades.concluida OR nova.concluida`,
    novo.aulas.flatMap((aula) =>
      Object.entries(aula.atividades).map(([atividadeId, concluida]) => [
        id,
        aula.percursoId,
        aula.aulaId,
        atividadeId,
        concluida,
      ]),
    ),
  );
  // Depois de acertar, o número de erros já não muda. O MySQL faz estas
  // alterações por ordem: `erros` tem de vir antes de `certa`.
  await inserir(
    ligacao,
    `INSERT INTO respostas (utilizador_id, percurso_id, aula_id, pergunta_id, certa, erros) VALUES ? AS nova
     ON DUPLICATE KEY UPDATE
       erros = IF(respostas.certa, respostas.erros, GREATEST(respostas.erros, nova.erros)),
       certa = respostas.certa OR nova.certa`,
    novo.aulas.flatMap((aula) =>
      Object.entries(aula.respostas).map(([perguntaId, { certa, erros }]) => [
        id,
        aula.percursoId,
        aula.aulaId,
        perguntaId,
        certa,
        erros,
      ]),
    ),
  );
  await inserir(
    ligacao,
    "INSERT INTO dias_atividade (utilizador_id, dia) VALUES ? ON DUPLICATE KEY UPDATE dia = dias_atividade.dia",
    novo.dias.map((dia) => [id, dia]),
  );
  await inserir(
    ligacao,
    `INSERT INTO simuladores_usados (utilizador_id, simulador_id) VALUES ?
     ON DUPLICATE KEY UPDATE simulador_id = simuladores_usados.simulador_id`,
    novo.simuladores.map((simuladorId) => [id, simuladorId]),
  );
  await inserir(
    ligacao,
    `INSERT INTO medalhas (utilizador_id, medalha_id, ganha_em) VALUES ? AS nova
     ON DUPLICATE KEY UPDATE ganha_em = LEAST(medalhas.ganha_em, nova.ganha_em)`,
    novo.medalhas.map((medalha) => [id, medalha.id, medalha.ganhaEm]),
  );
}

async function lerProgresso(ligacao: PoolConnection, id: number): Promise<Progresso> {
  const ler = async (sql: string): Promise<RowDataPacket[]> => (await ligacao.execute<RowDataPacket[]>(sql, [id]))[0];

  const aulas = new Map<string, Aula>();
  const chave = (linha: RowDataPacket): string => `${linha.percurso_id}/${linha.aula_id}`;
  for (const linha of await ler(
    "SELECT percurso_id, aula_id, concluida, concluida_em FROM aulas WHERE utilizador_id = ?",
  )) {
    aulas.set(chave(linha), {
      percursoId: linha.percurso_id,
      aulaId: linha.aula_id,
      // O MySQL guarda TRUE e FALSE como 1 e 0.
      concluida: linha.concluida === 1,
      concluidaEm: linha.concluida_em,
      atividades: {},
      respostas: {},
    });
  }
  for (const linha of await ler(
    "SELECT percurso_id, aula_id, atividade_id, concluida FROM atividades WHERE utilizador_id = ?",
  )) {
    const aula = aulas.get(chave(linha));
    if (aula !== undefined) aula.atividades[linha.atividade_id] = linha.concluida === 1;
  }
  for (const linha of await ler(
    "SELECT percurso_id, aula_id, pergunta_id, certa, erros FROM respostas WHERE utilizador_id = ?",
  )) {
    const aula = aulas.get(chave(linha));
    if (aula !== undefined) aula.respostas[linha.pergunta_id] = { certa: linha.certa === 1, erros: linha.erros };
  }

  const dias = await ler("SELECT dia FROM dias_atividade WHERE utilizador_id = ? ORDER BY dia");
  const simuladores = await ler("SELECT simulador_id FROM simuladores_usados WHERE utilizador_id = ?");
  const medalhas = await ler("SELECT medalha_id, ganha_em FROM medalhas WHERE utilizador_id = ? ORDER BY ganha_em");
  return {
    aulas: [...aulas.values()],
    dias: dias.map((linha) => linha.dia),
    simuladores: simuladores.map((linha) => linha.simulador_id),
    medalhas: medalhas.map((linha) => ({ id: linha.medalha_id, ganhaEm: linha.ganha_em })),
  };
}
