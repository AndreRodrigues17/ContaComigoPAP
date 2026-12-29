/**
 * Pedidos ao servidor do ContaComigo (pasta `servidor/`). Em desenvolvimento,
 * o Vite encaminha os endereços `/api` para lá (ver `vite.config.ts`).
 */

/** Dados da conta, tal como o servidor os envia. */
export type AccountData = {
  nomeUtilizador: string;
  nome: string;
  percursoId: string | null;
};

export type ApiError = {
  message: string;
  /** Campo do formulário a que o erro diz respeito, se for o caso. */
  field?: string;
  /** Código HTTP; `null` quando o servidor não respondeu. */
  status: number | null;
};

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };

const UNAVAILABLE: ApiError = {
  message: "Não conseguimos ligar ao servidor. Tenta outra vez daqui a pouco.",
  status: null,
};

async function request<T>(method: string, path: string, body?: unknown, keepalive = false): Promise<ApiResult<T>> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      // O pedido continua mesmo que a página feche.
      keepalive,
    });
  } catch {
    return { ok: false, error: UNAVAILABLE };
  }

  if (response.status === 204) return { ok: true, data: undefined as T };

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    // Resposta que não veio do servidor do ContaComigo (ex.: está desligado).
    return { ok: false, error: UNAVAILABLE };
  }
  if (response.ok) return { ok: true, data: data as T };

  const { erro, campo } = data as { erro?: string; campo?: string };
  return { ok: false, error: { message: erro ?? UNAVAILABLE.message, field: campo, status: response.status } };
}

type AccountResponse = { conta: AccountData };

export type RegisterInput = { nome: string; nomeUtilizador: string; palavraPasse: string; percursoId: string };

/** Uma aula, tal como o servidor a guarda. */
export type LessonData = {
  percursoId: string;
  aulaId: string;
  concluida: boolean;
  concluidaEm: string | null;
  atividades: Record<string, boolean>;
  /** `erros` é `null` quando não se sabe quantas vezes errou. */
  respostas: Record<string, { certa: boolean; erros: number | null }>;
};

export type ProgressData = {
  aulas: LessonData[];
  dias: string[];
  simuladores: string[];
  medalhas: Array<{ id: string; ganhaEm: string }>;
};

/** O que mudou neste navegador, e os percursos a apagar antes de o juntar. */
export type SyncInput = ProgressData & { nomeUtilizador: string; reiniciar: string[] };

export const api = {
  getSession: () => request<{ conta: AccountData | null }>("GET", "/sessao"),
  login: (input: { nomeUtilizador: string; palavraPasse: string }) =>
    request<AccountResponse>("POST", "/sessao", input),
  logout: () => request<void>("DELETE", "/sessao"),
  register: (input: RegisterInput) => request<AccountResponse>("POST", "/contas", input),
  updateAccount: (input: { nome: string; percursoId: string | null }) =>
    request<AccountResponse>("PATCH", "/conta", input),
  /** Junta o progresso ao da conta e devolve tudo o que lá está. */
  syncProgress: (input: SyncInput, keepalive: boolean) =>
    request<ProgressData>("POST", "/progresso", input, keepalive),
  deleteAccount: () => request<void>("DELETE", "/conta"),
};
