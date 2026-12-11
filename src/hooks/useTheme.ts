import { useCallback, useEffect, useState } from "react";
import type { Theme } from "../types";

const STORAGE_KEY = "contacomigo-theme";

/** Devolve o tema escolhido pelo utilizador, ou `null` se nunca escolheu (ou se o localStorage estiver indisponível). */
function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch {
    return null;
  }
}

function getSystemTheme(): Theme {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

/**
 * Lê o tema inicial: 1) escolha guardada no localStorage;
 * 2) preferência do sistema operativo; 3) "light" como fallback.
 */
function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return readStoredTheme() ?? getSystemTheme();
}

/**
 * Gere o tema visual da aplicação (light/dark).
 * - Aplica o tema no <html data-theme="..."> (independente do modo do browser).
 * - Só guarda no localStorage quando o utilizador escolhe o tema no botão.
 * - Enquanto o utilizador nunca escolheu, acompanha mudanças do sistema.
 */
export function useTheme(): { theme: Theme; toggleTheme: () => void } {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Acompanhar o sistema apenas enquanto não existir escolha guardada.
  useEffect(() => {
    if (readStoredTheme() !== null) return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent): void => {
      if (readStoredTheme() !== null) return; // entretanto o utilizador escolheu
      setTheme(event.matches ? "dark" : "light");
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage indisponível: o tema aplica-se só nesta sessão. */
    }
  }, [theme]);

  return { theme, toggleTheme };
}
