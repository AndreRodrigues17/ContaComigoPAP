import express from "express";
import type { NextFunction, Request, Response } from "express";
import type { RowDataPacket } from "mysql2/promise";
import { baseDeDados } from "./baseDeDados.ts";
import { contas } from "./contas.ts";
import { ErroPedido } from "./erros.ts";
import { progresso } from "./progresso.ts";

export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

// As respostas têm dados pessoais: o navegador não as guarda.
app.use((_pedido, resposta, seguinte) => {
  resposta.set("Cache-Control", "no-store");
  seguinte();
});

/** Página de teste: diz se o servidor consegue falar com a base de dados. */
app.get("/api/estado", async (_pedido, resposta) => {
  try {
    const [linhas] = await baseDeDados.query<RowDataPacket[]>(
      "SELECT COUNT(*) AS tabelas FROM information_schema.tables WHERE table_schema = DATABASE()",
    );
    resposta.json({ servidor: "ligado", baseDeDados: "ligada", tabelas: linhas[0]?.tabelas });
  } catch (erro) {
    // O motivo fica só no terminal: quem visita o site não precisa de o ver.
    console.error("Não consegui falar com a base de dados:", erro);
    resposta.status(503).json({ servidor: "ligado", baseDeDados: "desligada" });
  }
});

app.use("/api", contas);
app.use("/api", progresso);

app.use((_pedido: Request, resposta: Response) => {
  resposta.status(404).json({ erro: "Este endereço não existe." });
});

// O Express só reconhece esta função como tratamento de erros se tiver os quatro parâmetros.
app.use((erro: unknown, _pedido: Request, resposta: Response, seguinte: NextFunction) => {
  if (resposta.headersSent) {
    seguinte(erro);
    return;
  }
  if (erro instanceof ErroPedido) {
    resposta.status(erro.estado).json({ erro: erro.message, campo: erro.campo });
    return;
  }
  const estado = typeof erro === "object" && erro !== null && "status" in erro ? Number(erro.status) : 500;
  if (estado >= 400 && estado < 500) {
    resposta.status(estado).json({ erro: "O pedido não é válido." });
    return;
  }
  console.error(erro);
  resposta.status(500).json({ erro: "Algo correu mal no servidor." });
});
