import mysql from "mysql2/promise";
import { configuracao } from "./configuracao.ts";
import { ligacaoSegura } from "./ligacaoSegura.ts";

const { servidor, porta, nome, utilizador, palavraPasse } = configuracao.baseDeDados;

/**
 * Ligações ao MySQL, partilhadas por todos os pedidos. O mysql2 abre-as
 * quando são precisas e volta a usá-las, em vez de abrir uma por pedido.
 */
export const baseDeDados = mysql.createPool({
  host: servidor,
  port: porta,
  database: nome,
  user: utilizador,
  password: palavraPasse,
  ...ligacaoSegura(servidor),
  connectionLimit: 10,
  // As datas com hora estão em UTC. Os dias (DATE) ficam em texto, "2026-12-15".
  timezone: "Z",
  dateStrings: ["DATE"],
});
