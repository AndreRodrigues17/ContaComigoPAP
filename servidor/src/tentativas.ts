/**
 * Limite de palavras-passe erradas: ao fim de 5 seguidas, é preciso esperar
 * 5 minutos. Conta por nome de utilizador e por ligação, para uma pessoa não
 * bloquear a conta de outra a partir de outro sítio. Fica só em memória.
 */
import { ErroPedido } from "./erros.ts";

const MAXIMO = 5;
const ESPERA_MS = 5 * 60 * 1000;

const tentativas = new Map<string, { total: number; ate: number }>();

/**
 * Conta uma tentativa, ou recusa-a se já houve demasiadas. Conta antes de
 * confirmar a palavra-passe, para não dar para enviar muitas ao mesmo tempo.
 */
export function contarTentativa(chave: string): void {
  const agora = Date.now();
  for (const [outra, { ate }] of tentativas) {
    if (ate <= agora) tentativas.delete(outra);
  }

  const total = tentativas.get(chave)?.total ?? 0;
  if (total >= MAXIMO) {
    throw new ErroPedido(429, "Erraste a palavra-passe várias vezes. Espera 5 minutos e tenta outra vez.");
  }
  tentativas.set(chave, { total: total + 1, ate: agora + ESPERA_MS });
}

/** Entrou com a palavra-passe certa: volta a ter todas as tentativas. */
export function limparTentativas(chave: string): void {
  tentativas.delete(chave);
}
