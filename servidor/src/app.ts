import express from "express";
import type { Request, Response } from "express";
import type { RowDataPacket } from "mysql2/promise";
import { baseDeDados } from "./baseDeDados.ts";

export const app = express();

app.disable("x-powered-by");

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

app.use((_pedido: Request, resposta: Response) => {
  resposta.status(404).json({ erro: "Este endereço não existe." });
});
