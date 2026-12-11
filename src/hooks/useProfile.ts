import { useCallback, useEffect, useState } from "react";
import type { UserProfile } from "../types";

const PROFILE_STORAGE_KEY = "contacomigo:profile";

/** Nome do evento disparado sempre que o perfil é alterado, para que outras
 * instâncias de `useProfile()` (ex.: a Navbar e a página Conta, que usam o
 * hook em separado) se atualizem de imediato, mesmo no mesmo separador do
 * navegador (o evento nativo "storage" só dispara em separadores diferentes). */
const PROFILE_CHANGED_EVENT = "contacomigo:profile-changed";

export const PROFILE_NAME_MAX_LENGTH = 30;

/** Confirma, de forma defensiva, que os dados lidos têm a forma esperada de um `UserProfile`. */
export function isValidProfile(value: unknown): value is UserProfile {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.name === "string" &&
    (candidate.preferredPathId === null || typeof candidate.preferredPathId === "string") &&
    typeof candidate.createdAt === "string" &&
    typeof candidate.updatedAt === "string"
  );
}

function readProfile(): UserProfile | null {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isValidProfile(parsed) ? parsed : null;
  } catch {
    // localStorage indisponível ou dados corrompidos: sem perfil guardado, só em memória.
    return null;
  }
}

/** Indica se, ao tentar ler o perfil, o localStorage estava indisponível ou os dados corrompidos. */
function detectStorageIssue(): boolean {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw === null) return false;
    const parsed: unknown = JSON.parse(raw);
    return !isValidProfile(parsed);
  } catch {
    return true;
  }
}

export type UseProfileResult = {
  profile: UserProfile | null;
  /** Verdadeiro se o localStorage estiver indisponível ou com dados de perfil corrompidos (aviso a mostrar na UI). */
  storageUnavailable: boolean;
  /** Cria ou atualiza o perfil (nome + percurso preferido); preserva `createdAt` se já existir perfil. */
  saveProfile: (input: { name: string; preferredPathId: string | null }) => void;
  /** Substitui todo o perfil (usado, por exemplo, na importação de dados). */
  replaceProfile: (profile: UserProfile | null) => void;
  /** Remove o perfil guardado. */
  clearProfile: () => void;
};

/**
 * Hook do perfil local (Fase 8): sem login, sem palavra-passe — só um nome
 * e um percurso preferido, guardados em `localStorage` com a chave
 * `contacomigo:profile`, seguindo o mesmo padrão defensivo de leitura já
 * usado por `useProgress`/`useTheme` (funciona em memória, com aviso, se o
 * localStorage estiver indisponível ou os dados guardados corrompidos).
 */
export function useProfile(): UseProfileResult {
  const [profile, setProfile] = useState<UserProfile | null>(() => readProfile());
  const [storageUnavailable, setStorageUnavailable] = useState<boolean>(() => detectStorageIssue());

  // Mantém-se sincronizado quando o perfil é alterado a partir de outra
  // instância deste hook (ex.: guardado na página Conta, refletido de
  // imediato na Navbar), mesmo dentro do mesmo separador do navegador.
  useEffect(() => {
    const handleChange = (): void => setProfile(readProfile());
    window.addEventListener(PROFILE_CHANGED_EVENT, handleChange);
    window.addEventListener("storage", handleChange);
    return () => {
      window.removeEventListener(PROFILE_CHANGED_EVENT, handleChange);
      window.removeEventListener("storage", handleChange);
    };
  }, []);

  const persist = useCallback((next: UserProfile | null) => {
    setProfile(next);
    try {
      if (next === null) {
        window.localStorage.removeItem(PROFILE_STORAGE_KEY);
      } else {
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
      }
      setStorageUnavailable(false);
    } catch {
      setStorageUnavailable(true);
    }
    try {
      window.dispatchEvent(new CustomEvent(PROFILE_CHANGED_EVENT));
    } catch {
      // Ambientes sem CustomEvent (muito improvável): sem atualização ao vivo, sem quebrar nada.
    }
  }, []);

  const saveProfile = useCallback(
    (input: { name: string; preferredPathId: string | null }) => {
      const now = new Date().toISOString();
      const next: UserProfile = {
        name: input.name,
        preferredPathId: input.preferredPathId,
        createdAt: profile?.createdAt ?? now,
        updatedAt: now,
      };
      persist(next);
    },
    [profile, persist],
  );

  const replaceProfile = useCallback(
    (next: UserProfile | null) => {
      persist(next);
    },
    [persist],
  );

  const clearProfile = useCallback(() => {
    persist(null);
  }, [persist]);

  return { profile, storageUnavailable, saveProfile, replaceProfile, clearProfile };
}
