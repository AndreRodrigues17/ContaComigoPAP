import type { ConnectionOptions } from "mysql2/promise";

const ESTE_COMPUTADOR = ["127.0.0.1", "::1", "localhost"];

/**
 * Como proteger a palavra-passe na ligação ao MySQL. No mesmo computador não
 * passa nada pela rede, por isso pode pedir-se a chave pública ao MySQL. Com a
 * base de dados noutro computador (site no ar), a ligação tem de ser cifrada (TLS).
 */
export function ligacaoSegura(servidor: string): ConnectionOptions {
  return ESTE_COMPUTADOR.includes(servidor) ? { allowPublicKeyRetrieval: true } : { ssl: {} };
}
