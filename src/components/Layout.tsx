import { Outlet } from "react-router-dom";
import type { Theme } from "../types";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AccountInvite } from "./account/AccountInvite";
import { UnlockToast } from "./achievements/UnlockToast";
import { useAchievements } from "../hooks/useAchievements";
import { joinAchievementsWithDefinitions } from "../utils/achievements";
import "../styles/Estilo-layout/Layout.css";

type LayoutProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

/**
 * Estrutura comum a todas as páginas: Navbar + conteúdo + Footer.
 * Inclui a ligação "saltar para o conteúdo" para navegação por teclado
 * e a toast de novas medalhas (Fase 9), visível em qualquer página.
 */
export function Layout({ theme, onToggleTheme }: LayoutProps) {
  const { toastAchievements, dismissToast } = useAchievements();

  return (
    <div className="layout">
      <a href="#conteudo" className="skip-link">
        Saltar para o conteúdo
      </a>
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main id="conteudo" className="layout__main">
        <Outlet />
      </main>
      <Footer />
      {/* Notificação de novas medalhas: role="status"/aria-live="polite",
          não rouba o foco e fecha sozinha ou manualmente. */}
      <UnlockToast
        achievements={joinAchievementsWithDefinitions(toastAchievements)}
        onDismiss={dismissToast}
      />
      <AccountInvite />
    </div>
  );
}
