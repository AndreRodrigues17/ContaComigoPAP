/**
 * Confirma que o progresso enviado pelo site tem a forma certa. O servidor não
 * conhece os textos das aulas, por isso verifica o percurso, o formato dos ids
 * e os tamanhos, e não se cada aula existe.
 */
import { ErroPedido } from "./erros.ts";
import { lerCorpo, validarPercurso } from "./validacao.ts";

export type Aula = {
  percursoId: string;
  aulaId: string;
  concluida: boolean;
  concluidaEm: Date | null;
  atividades: Record<string, boolean>;
  /** `erros` é `null` quando não se sabe quantas vezes errou. */
  respostas: Record<string, { certa: boolean; erros: number | null }>;
};

export type Progresso = {
  aulas: Aula[];
  /** Dias em Portugal, "AAAA-MM-DD". */
  dias: string[];
  simuladores: string[];
  medalhas: Array<{ id: string; ganhaEm: Date }>;
};

function invalido(): ErroPedido {
  return new ErroPedido(400, "O progresso enviado não é válido.");
}

function lerLista(valor: unknown, maximo: number): unknown[] {
  if (!Array.isArray(valor) || valor.length > maximo) throw invalido();
  return valor;
}

function lerId(valor: unknown, maximo: number): string {
  if (typeof valor !== "string" || valor.length > maximo || !/^[a-z0-9-]+$/.test(valor)) throw invalido();
  return valor;
}

function lerBooleano(valor: unknown): boolean {
  if (typeof valor !== "boolean") throw invalido();
  return valor;
}

/** As colunas DATETIME só guardam segundos: cortar aqui evita que o MySQL arredonde para cima. */
function lerData(valor: unknown): Date {
  const data = typeof valor === "string" ? new Date(valor) : null;
  if (data === null || !(data.getUTCFullYear() >= 2000 && data.getUTCFullYear() < 2100)) throw invalido();
  data.setUTCMilliseconds(0);
  return data;
}

function lerDia(valor: unknown): string {
  if (typeof valor !== "string" || !/^20\d{2}-\d{2}-\d{2}$/.test(valor)) throw invalido();
  // Recusa dias que não existem, como 31 de fevereiro.
  const data = new Date(`${valor}T00:00:00Z`);
  if (Number.isNaN(data.getTime()) || data.toISOString().slice(0, 10) !== valor) throw invalido();
  return valor;
}

/** Lê um objeto de ids para valores. Os ids já vêm verificados, por isso não há `__proto__`. */
function lerPorId<T>(valor: unknown, ler: (item: unknown) => T): Record<string, T> {
  const entradas = Object.entries(lerCorpo(valor));
  if (entradas.length > 50) throw invalido();
  return Object.fromEntries(entradas.map(([id, item]) => [lerId(id, 80), ler(item)]));
}

function lerAula(valor: unknown): Aula {
  const aula = lerCorpo(valor);
  return {
    percursoId: validarPercurso(aula.percursoId),
    aulaId: lerId(aula.aulaId, 80),
    concluida: lerBooleano(aula.concluida),
    concluidaEm: aula.concluidaEm === null ? null : lerData(aula.concluidaEm),
    atividades: lerPorId(aula.atividades, lerBooleano),
    respostas: lerPorId(aula.respostas, (item) => {
      const { certa, erros } = lerCorpo(item);
      if (erros !== null && !(Number.isInteger(erros) && Number(erros) >= 0 && Number(erros) <= 1_000_000)) {
        throw invalido();
      }
      return { certa: lerBooleano(certa), erros: erros === null ? null : Number(erros) };
    }),
  };
}

export function validarProgresso(corpo: Record<string, unknown>): Progresso & { reiniciar: string[] } {
  return {
    reiniciar: lerLista(corpo.reiniciar, 50).map(validarPercurso),
    aulas: lerLista(corpo.aulas, 500).map(lerAula),
    dias: lerLista(corpo.dias, 10_000).map(lerDia),
    simuladores: lerLista(corpo.simuladores, 100).map((id) => lerId(id, 40)),
    medalhas: lerLista(corpo.medalhas, 500).map((item) => {
      const { id, ganhaEm } = lerCorpo(item);
      return { id: lerId(id, 80), ganhaEm: lerData(ganhaEm) };
    }),
  };
}
