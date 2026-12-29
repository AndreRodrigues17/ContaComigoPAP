/**
 * De quem são os dados deste navegador e o que falta enviar para a conta
 * (`contacomigo:session`). Sem esta chave, os dados são de alguém sem conta.
 * Fica em localStorage para nada se perder se a página fechar antes de enviar.
 */
export const SYNC_STATE_STORAGE_KEY = "contacomigo:session";

export type SyncState = {
  /** Nome de utilizador da conta; `null` em versões antigas, que não o guardavam. */
  owner: string | null;
  /** Há alterações por enviar. */
  pending: boolean;
  /** Percursos alterados desde o último envio. */
  changedPaths: string[];
  /** Percursos reiniciados: o servidor apaga-os antes de juntar o resto. */
  resetPaths: string[];
  /** Sobe a cada alteração, para se saber se mudou algo durante um envio. */
  revision: number;
  /** A sessão acabou com alterações por enviar: ficam à espera que o dono volte. */
  expired: boolean;
};

const EMPTY: SyncState = {
  owner: null,
  pending: false,
  changedPaths: [],
  resetPaths: [],
  revision: 0,
  expired: false,
};

export function readSyncState(): SyncState | null {
  try {
    const raw = window.localStorage.getItem(SYNC_STATE_STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null ? { ...EMPTY, ...parsed } : EMPTY;
  } catch {
    return null;
  }
}

export function writeSyncState(state: Partial<SyncState>): void {
  try {
    window.localStorage.setItem(SYNC_STATE_STORAGE_KEY, JSON.stringify({ ...EMPTY, ...state }));
  } catch {
    // Sem localStorage não há dados locais para enviar.
  }
}

function addTo(list: string[], item: string): string[] {
  return list.includes(item) ? list : [...list, item];
}

/** Anota que há dados por enviar. Devolve `false` se os dados não forem de nenhuma conta. */
export function markChanged(pathId?: string): boolean {
  const state = readSyncState();
  if (state === null || state.owner === null) return false;
  writeSyncState({
    ...state,
    pending: true,
    changedPaths: pathId === undefined ? state.changedPaths : addTo(state.changedPaths, pathId),
    revision: state.revision + 1,
  });
  return true;
}

/** Anota que um percurso foi reiniciado (chamar antes de o apagar do navegador). */
export function markPathReset(pathId: string): void {
  if (!markChanged(pathId)) return;
  const state = readSyncState();
  if (state !== null) writeSyncState({ ...state, resetPaths: addTo(state.resetPaths, pathId) });
}
