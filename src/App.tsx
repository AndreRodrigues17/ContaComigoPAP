import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { Courses } from "./pages/Courses";
import { Tools } from "./pages/Tools";
import { ToolPage } from "./pages/ToolPage";
import { About } from "./pages/About";
import { Account } from "./pages/Account";
import { Conquistas } from "./pages/Conquistas";
import { Dashboard } from "./pages/Dashboard";
import { CertificatePage } from "./pages/CertificatePage";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { CoursePath } from "./pages/CoursePath";
import { ModulePage } from "./pages/ModulePage";
import { NotFound } from "./pages/NotFound";
import { useTheme } from "./hooks/useTheme";
import { AchievementsProvider } from "./hooks/useAchievements";
import { SessionProvider } from "./hooks/useSession";

// Traz milhares de perguntas: só é descarregada quando se abre o assistente.
const Assistant = lazy(() => import("./pages/Assistant").then((page) => ({ default: page.Assistant })));

/**
 * Componente raiz do ContaComigo (Fase 1).
 * Define o roteamento (sem recarregar a página) e partilha o tema com o Layout.
 * O AchievementsProvider (Fase 9) envolve todas as rotas para que as
 * medalhas sejam avaliadas uma única vez e a toast de desbloqueio apareça
 * em qualquer página.
 */
export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <SessionProvider>
        <AchievementsProvider>
          <ScrollToTop />
          <Routes>
            <Route
              element={<Layout theme={theme} onToggleTheme={toggleTheme} />}
            >
              <Route path="/" element={<Home />} />
              <Route path="/percursos" element={<Courses />} />
              <Route path="/percursos/:pathSlug" element={<CoursePath />} />
              <Route path="/percursos/:pathSlug/:moduleId" element={<ModulePage />} />
              <Route path="/ferramentas" element={<Tools />} />
              <Route path="/ferramentas/:toolId" element={<ToolPage />} />
              <Route path="/conquistas" element={<Conquistas />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route
                path="/assistente"
                element={
                  <Suspense fallback={<p className="section" role="status">A abrir o assistente…</p>}>
                    <Assistant />
                  </Suspense>
                }
              />
              <Route path="/certificado/:pathId" element={<CertificatePage />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/conta" element={<Account />} />
              <Route path="/entrar" element={<Login />} />
              <Route path="/criar-conta" element={<Register />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </AchievementsProvider>
      </SessionProvider>
    </BrowserRouter>
  );
}
