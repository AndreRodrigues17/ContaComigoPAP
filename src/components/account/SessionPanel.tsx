import { useState } from "react";
import { Link } from "react-router-dom";
import { useSession } from "../../hooks/useSession";
import "../../styles/Estilo-conta/ProfileForm.css";
import "../../styles/Estilo-conta/AuthForm.css";

/** Na página Conta: quem tem a sessão iniciada, ou os botões para entrar e criar conta. */
export function SessionPanel() {
  const { status, account, logout, refresh } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogout = async (): Promise<void> => {
    setBusy(true);
    const result = await logout();
    setBusy(false);
    setError(result?.message ?? null);
  };

  const handleRetry = async (): Promise<void> => {
    setBusy(true);
    await refresh();
    setBusy(false);
  };

  if (status === "checking") return <p className="session-panel__text">A ver se tens a sessão iniciada…</p>;

  if (status === "offline") {
    return (
      <div className="session-panel">
        <p className="session-panel__text" role="status">
          Não conseguimos ligar ao servidor, por isso agora não dá para entrar nem criar conta. Podes continuar a usar o
          site: o progresso das aulas fica neste navegador.
        </p>
        <div className="session-panel__actions">
          <button type="button" className="btn btn--outline btn--sm" onClick={handleRetry} disabled={busy}>
            Tentar outra vez
          </button>
        </div>
      </div>
    );
  }

  if (account === null) {
    return (
      <div className="session-panel">
        <p className="session-panel__text">
          Não é obrigatório. Com uma conta, o teu nome e o teu percurso aparecem em qualquer computador onde entres.
        </p>
        <div className="session-panel__actions">
          <Link to="/criar-conta" className="btn btn--primary btn--sm">
            Criar conta
          </Link>
          <Link to="/entrar" className="btn btn--outline btn--sm">
            Entrar
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="session-panel">
      <p className="session-panel__text">
        Entraste como <strong className="session-panel__user">{account.nomeUtilizador}</strong>.
      </p>
      <p className="session-panel__text">
        O teu nome e o teu percurso estão na conta. As aulas e as medalhas ficam neste navegador.
      </p>
      <div className="session-panel__actions">
        <button type="button" className="btn btn--outline btn--sm" onClick={handleLogout} disabled={busy}>
          Terminar sessão
        </button>
      </div>
      {error !== null && (
        <p className="profile-form__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
