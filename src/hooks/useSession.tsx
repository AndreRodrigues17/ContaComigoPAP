/**
 * `useSession`: quem tem a sessão iniciada. Fornecido por `SessionProvider`
 * (montado uma vez, no topo da aplicação), para o servidor só ser consultado
 * uma vez ao abrir o site.
 *
 * Com sessão iniciada, o nome e o percurso vêm da conta e são copiados para o
 * perfil local (`useProfile`), que é o que o resto do site lê. Sem sessão, ou
 * com o servidor desligado, o site funciona só com os dados do navegador.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { api, type AccountData, type ApiError, type ApiResult, type RegisterInput } from "../utils/api";
import { useProfile } from "./useProfile";

/** "checking": ainda a perguntar; "offline": o servidor não respondeu. */
export type SessionStatus = "checking" | "guest" | "signed-in" | "offline";

export type UseSessionResult = {
  status: SessionStatus;
  account: AccountData | null;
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

  /** Copia o nome e o percurso da conta para o perfil local. */
  const showAccount = useCallback(
    (next: AccountData) => {
      const now = new Date().toISOString();
      replaceProfile({ name: next.nome, preferredPathId: next.percursoId, createdAt: now, updatedAt: now });
      setAccount(next);
      setStatus("signed-in");
    },
    [replaceProfile],
  );

  /** Sai da conta e tira o nome e o percurso dela deste navegador (continuam no servidor). */
  const leave = useCallback(() => {
    replaceProfile(null);
    setAccount(null);
    setStatus("guest");
  }, [replaceProfile]);

  const applySession = useCallback(
    (result: ApiResult<{ conta: AccountData | null }>) => {
      if (!result.ok) {
        setStatus("offline");
      } else if (result.data.conta === null) {
        setAccount(null);
        setStatus("guest");
      } else {
        showAccount(result.data.conta);
      }
    },
    [showAccount],
  );

  const refresh = useCallback(async () => applySession(await api.getSession()), [applySession]);

  useEffect(() => {
    let cancelled = false;
    void api.getSession().then((result) => {
      if (!cancelled) applySession(result);
    });
    return () => {
      cancelled = true;
    };
  }, [applySession]);

  const value = useMemo<UseSessionResult>(() => {
    const enterWith = (result: ApiResult<{ conta: AccountData }>): ApiError | null => {
      if (!result.ok) return result.error;
      showAccount(result.data.conta);
      return null;
    };
    const leaveWith = (result: ApiResult<void>): ApiError | null => {
      if (!result.ok) return checkExpired(result.error);
      leave();
      return null;
    };
    /** Se a sessão já não existir no servidor, sai também aqui. */
    const checkExpired = (error: ApiError): ApiError => {
      if (error.status === 401) leave();
      return error;
    };

    return {
      status,
      account,
      refresh,
      login: async (nomeUtilizador, palavraPasse) => enterWith(await api.login({ nomeUtilizador, palavraPasse })),
      register: async (input) => enterWith(await api.register(input)),
      logout: async () => leaveWith(await api.logout()),
      updateAccount: async (input) => {
        const result = await api.updateAccount(input);
        return result.ok ? enterWith(result) : checkExpired(result.error);
      },
      deleteAccount: async () => leaveWith(await api.deleteAccount()),
    };
  }, [status, account, refresh, showAccount, leave]);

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
