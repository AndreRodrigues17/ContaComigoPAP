/**
 * Palavras-passe guardadas como hash. Um hash só funciona num sentido: dá para
 * confirmar se uma palavra-passe está certa, mas não para a descobrir a partir
 * do que está na base de dados. O `scrypt` é lento de propósito, para ser
 * difícil experimentar milhões de palavras-passe.
 */
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

// N, r e p dizem quanto trabalho dá cada hash (cerca de 32 MB de memória).
const N = 2 ** 15;
const R = 8;
const P = 3;
const TAMANHO = 32;

function calcular(palavraPasse: string, sal: Buffer, n: number, r: number, p: number): Promise<Buffer> {
  return new Promise((resolver, rejeitar) => {
    // NFC: "é" conta como a mesma letra em qualquer teclado.
    scrypt(palavraPasse.normalize("NFC"), sal, TAMANHO, { N: n, r, p, maxmem: 256 * n * r }, (erro, hash) => {
      if (erro !== null) rejeitar(erro);
      else resolver(hash);
    });
  });
}

/**
 * Devolve "scrypt$N$r$p$sal$hash". O sal é aleatório, por isso duas pessoas
 * com a mesma palavra-passe ficam com textos diferentes na base de dados.
 */
export async function criarHash(palavraPasse: string): Promise<string> {
  const sal = randomBytes(16);
  const hash = await calcular(palavraPasse, sal, N, R, P);
  return ["scrypt", N, R, P, sal.toString("base64url"), hash.toString("base64url")].join("$");
}

/** Confirma se a palavra-passe corresponde ao hash guardado. */
export async function confirmarPalavraPasse(palavraPasse: string, guardado: string): Promise<boolean> {
  const [tipo, n, r, p, sal, hash] = guardado.split("$");
  if (tipo !== "scrypt" || sal === undefined || hash === undefined) return false;
  const esperado = Buffer.from(hash, "base64url");
  const obtido = await calcular(palavraPasse, Buffer.from(sal, "base64url"), Number(n), Number(r), Number(p));
  return esperado.length === obtido.length && timingSafeEqual(esperado, obtido);
}
