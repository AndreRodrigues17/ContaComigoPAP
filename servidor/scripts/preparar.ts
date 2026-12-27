/**
 * Prepara a ligação do servidor ao MySQL (`npm run preparar`, uma só vez por
 * computador). Pede a palavra-passe do `root`, que não fica guardada, e:
 * 1. cria o utilizador `contacomigo`, que só pode ler e alterar os dados da
 *    base de dados `contacomigo`, com uma palavra-passe ao calhas;
 * 2. guarda essa palavra-passe no ficheiro `.env`.
 */
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { ligacaoSegura } from "../src/ligacaoSegura.ts";

const FICHEIRO = fileURLToPath(new URL("../.env", import.meta.url));
const SERVIDOR = "127.0.0.1";
const PORTA = Number(process.env.BD_PORTA ?? 3306);

async function pedirPalavraPasse(pergunta: string): Promise<string> {
  process.stdout.write(pergunta);
  // Saída que não escreve nada, para a palavra-passe não aparecer no ecrã.
  const semEco = new Writable({ write: (_texto, _codificacao, pronto) => pronto() });
  const leitor = createInterface({ input: process.stdin, output: semEco, terminal: process.stdin.isTTY });
  // Ctrl+C cancela o pedido.
  const cancelar = new AbortController();
  leitor.on("SIGINT", () => cancelar.abort());
  try {
    return await leitor.question("", { signal: cancelar.signal });
  } finally {
    leitor.close();
    process.stdout.write("\n");
  }
}

async function preparar(): Promise<void> {
  if (existsSync(FICHEIRO)) {
    console.log("O ficheiro .env já existe, por isso não mudei nada. Para o refazer, apaga-o primeiro.");
    return;
  }

  const palavraPasseRoot = await pedirPalavraPasse("Palavra-passe do root do MySQL (não aparece enquanto escreves): ");
  const ligacao = await mysql.createConnection({
    host: SERVIDOR,
    port: PORTA,
    user: "root",
    password: palavraPasseRoot,
    ...ligacaoSegura(SERVIDOR),
  });

  try {
    const palavraPasse = randomBytes(24).toString("base64url");
    await ligacao.query("CREATE USER IF NOT EXISTS 'contacomigo'@'localhost'");
    await ligacao.query("ALTER USER 'contacomigo'@'localhost' IDENTIFIED BY ?", [palavraPasse]);
    await ligacao.query("GRANT SELECT, INSERT, UPDATE, DELETE ON contacomigo.* TO 'contacomigo'@'localhost'");

    writeFileSync(
      FICHEIRO,
      [
        "# Criado por `npm run preparar`. Não partilhes este ficheiro.",
        "PORTA=3001",
        `BD_SERVIDOR=${SERVIDOR}`,
        `BD_PORTA=${PORTA}`,
        "BD_NOME=contacomigo",
        "BD_UTILIZADOR=contacomigo",
        `BD_PALAVRA_PASSE=${palavraPasse}`,
        "",
      ].join("\n"),
    );
    console.log("TUDO PRONTO. Criei o utilizador contacomigo no MySQL e o ficheiro .env.");
  } finally {
    await ligacao.end();
  }
}

try {
  await preparar();
} catch (erro) {
  const codigo = typeof erro === "object" && erro !== null && "code" in erro ? erro.code : undefined;
  if (codigo === "ABORT_ERR") console.error("Cancelado. Não mudei nada.");
  else if (codigo === "ER_ACCESS_DENIED_ERROR") console.error("FALHOU: a palavra-passe do root não está certa. Tenta outra vez.");
  else if (codigo === "ECONNREFUSED") console.error("FALHOU: o MySQL não está a correr neste computador.");
  else console.error("FALHOU:", erro);
  process.exitCode = 1;
}
