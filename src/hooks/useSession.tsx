/**
 * `useSession`: quem tem a sessão iniciada. Fornecido por `SessionProvider`
 * (montado uma vez, no topo da aplicação), para o servidor só ser consultado
 * uma vez ao abrir o site.
 *
 * Com sessão iniciada, o nome e o percurso vêm da conta e são copiados para o
 * perfil local (`useProfile`), que é o que o resto do site lê, e o progresso é
 * enviado para a conta (`utils/accountSync.ts`). Sem sessão, ou com o servidor
 * desligado, o site funciona só com os dados do navegador.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, type AccountData, type ApiError, type ApiResult, type RegisterInput } from "../utils/api";
import { clearAllAppData } from "../utils/accountData";
import { claimLocalData, syncNow, watchLocalChanges } from "../utils/accountSync";
import { SYNC_STATE_STORAGE_KEY, readSyncState, writeSyncState } from "../utils/syncState";
import { useProfile } from "./useProfile";

/** Espera um pouco antes de enviar, para juntar várias alterações seguidas. */
const SAVE_DELAY_MS = 1500;
const RETRY_DELAY_MS = 30_000;

/** "checking": ainda a perguntar; "offline": o servidor não respondeu. */
export type SessionStatus = "checking" | "guest" | "signed-in" | "offline";

/** "failed": há progresso que ainda só está neste navegador. */
export type SaveStatus = "saved" | "saving" | "failed";

export type UseSessionResult = {
  status: SessionStatus;
  account: AccountData | null;
  saveStatus: SaveStatus;
  /** Conta cuja sessão acabou com progresso por enviar, à espera que volte a entrar. */
  expiredOwner: string | null;
  /** As ações devolvem o erro a mostrar, ou `null` se correram bem. */
  login: (nomeUtilizador: string, palavraPasse: string) => Promise<ApiError | null>;
  register: (input: RegisterInput) => Promise<ApiError | null>;
  logout: () => Promise<ApiError | null>;
  updateAccount: (input: { nome: string; percursoId: string | null }) => Promise<ApiError | null>;
  deleteAccount: () => Promise<ApiError | null>;
  /** Volta a perguntar ao servidor quem tem a sessão iniciada. */
  refresh: () => Promise<void>;
};

const SessionContext = createContext<UseSessionResult | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const { replaceProfile } = useProfile();
  const [status, setStatus] = useState<SessionStatus>("checking");
  const [account, setAccount] = useState<AccountData | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("saved");
  const [expiredOwner, setExpiredOwner] = useState<string | null>(null);

  /** Copia o nome e o percurso da conta para o perfil local. */
  const showAccount = useCallback(
    (next: AccountData) => {
      const now = new Date().toISOString();
      replaceProfile({ name: next.nome, preferredPathId: next.percursoId, createdAt: now, updatedAt: now });
      setAccount(next);
      setExpiredOwner(null);
      setStatus("signed-in");
    },
    [replaceProfile],
  );

  const enter = useCallback(
    async (next: AccountData) => {
      claimLocalData(next.nomeUtilizador);
      // O progresso vem antes do perfil: assim as medalhas que a conta já tem
      // não aparecem como novas.
      const error = await syncNow();
      setSaveStatus(error === null ? "saved" : "failed");
      showAccount(next);
    },
    [showAccount],
  );

  /** Sai da conta e tira os dados dela deste navegador (continuam no servidor). */
  const leave = useCallback(() => {
    clearAllAppData();
    replaceProfile(null);
    setAccount(null);
    setExpiredOwner(null);
    setSaveStatus("saved");
    setStatus("guest");
  }, [replaceProfile]);

  /** O servidor diz que não há sessão: ou nunca houve, ou acabou sem a pessoa sair. */
  const becomeGuest = useCallback(() => {
    const state = readSyncState();
    if (state !== null && state.owner !== null && !state.pending) {
      leave();
      return;
    }
    if (state !== null && !state.expired) {
      // Com progresso por enviar, os dados ficam aqui até o dono voltar a entrar.
      if (state.owner === null) window.localStorage.removeItem(SYNC_STATE_STORAGE_KEY);
      else writeSyncState({ ...state, expired: true });
      replaceProfile(null);
    }
    setAccount(null);
    setExpiredOwner(state?.owner ?? null);
    setStatus("guest");
  }, [leave, replaceProfile]);

  const applySession = useCallback(
    async (result: ApiResult<{ conta: AccountData | null }>) => {
      if (!result.ok) setStatus("offline");
      else if (result.data.conta === null) becomeGuest();
      else await enter(result.data.conta);
    },
    [enter, becomeGuest],
  );

  const refresh = useCallback(async () => applySession(await api.getSession()), [applySession]);

  useEffect(() => {
    let cancelled = false;
    void api.getSession().then((result) => {
      if (!cancelled) void applySession(result);
    });
    return () => {
      cancelled = true;
    };
  }, [applySession]);

  // Envia o progresso pouco depois de cada alteração, e logo que a página
  // deixa de se ver (a pessoa pode estar a fechá-la).
  const isSignedIn = status === "signed-in";
  useEffect(() => {
    let timer: number | undefined;
    const save = async (keepalive: boolean): Promise<void> => {
      window.clearTimeout(timer);
      setSaveStatus("saving");
      const error = await syncNow(keepalive);
      setSaveStatus(error === null ? "saved" : "failed");
      // A sessão acabou, ou entrou outra conta noutro separador.
      if (error?.status === 401 || error?.status === 409) await refresh();
    };
    const stopWatching = watchLocalChanges(() => {
      if (!isSignedIn) return; // Fica anotado, e é enviado quando entrar.
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void save(false), SAVE_DELAY_MS);
    });
    const handleVisibility = (): void => {
      if (isSignedIn && document.visibilityState === "hidden" && readSyncState()?.pending === true) void save(true);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.clearTimeout(timer);
      stopWatching();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isSignedIn, refresh]);

  // Se falhou, tenta outra vez sozinho (sem conta não há nada para enviar).
  const needsRetry = saveStatus === "failed" || status === "offline";
  useEffect(() => {
    if (!needsRetry) return;
    const retry = (): void => {
      if (readSyncState()?.owner) void refresh();
    };
    const timer = window.setInterval(retry, RETRY_DELAY_MS);
    window.addEventListener("online", retry);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("online", retry);
    };
  }, [needsRetry, refresh]);

  // Alguém entrou ou saiu noutro separador.
  const accountName = account?.nomeUtilizador ?? null;
  useEffect(() => {
    const handleStorage = (event: StorageEvent): void => {
      if (event.key !== SYNC_STATE_STORAGE_KEY && event.key !== null) return;
      if ((readSyncState()?.owner ?? null) !== accountName) void refresh();
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [accountName, refresh]);

  const value = useMemo<UseSessionResult>(() => {
    const enterWith = async (result: ApiResult<{ conta: AccountData }>): Promise<ApiError | null> => {
      if (!result.ok) return result.error;
      await enter(result.data.conta);
      return null;
    };
    /** Se a sessão já não existir no servidor, sai também aqui. */
    const checkExpired = (error: ApiError): ApiError => {
      if (error.status === 401) becomeGuest();
      return error;
    };

    return {
      status,
      account,
      saveStatus,
      expiredOwner,
      refresh,
      login: async (nomeUtilizador, palavraPasse) => enterWith(await api.login({ nomeUtilizador, palavraPasse })),
      register: async (input) => enterWith(await api.register(input)),
      logout: async () => {
        // Sair apaga os dados daqui, por isso primeiro têm de estar na conta.
        const saveError = await syncNow();
        if (saveError?.status === 401) {
          becomeGuest();
          return null;
        }
        if (saveError !== null && (saveError.status === null || saveError.status >= 500)) {
          setSaveStatus("failed");
          return { ...saveError, message: "Não conseguimos guardar o teu progresso, por isso não saíste. Tenta outra vez daqui a pouco." };
        }
        const result = await api.logout();
        if (!result.ok) return result.error;
        leave();
        return null;
      },
      updateAccount: async (input) => {
        const result = await api.updateAccount(input);
        if (!result.ok) return checkExpired(result.error);
        showAccount(result.data.conta);
        return null;
      },
      deleteAccount: async () => {
        const result = await api.deleteAccount();
        if (!result.ok) return checkExpired(result.error);
        leave();
        return null;
      },
    };
  }, [status, account, saveStatus, expiredOwner, refresh, enter, showAccount, leave, becomeGuest]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

/** Acesso à sessão (dentro de `SessionProvider`). */
// oxlint-disable-next-line react/only-export-components -- hook e provider são a mesma unidade (contexto), como em useAchievements.
export function useSession(): UseSessionResult {
  const context = useContext(SessionContext);
  if (context === null) {
    throw new Error("useSession tem de ser usado dentro de SessionProvider.");
  }
  return context;
}
