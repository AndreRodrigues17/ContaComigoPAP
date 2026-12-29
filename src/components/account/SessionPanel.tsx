import { useState } from "react";
import { Link } from "react-router-dom";
import { useSession, type SaveStatus } from "../../hooks/useSession";
import "../../styles/Estilo-conta/ProfileForm.css";
import "../../styles/Estilo-conta/AuthForm.css";

const SAVE_STATUS_TEXT: Record<SaveStatus, string> = {
  saved: "O teu progresso está guardado na conta.",
  saving: "A guardar o teu progresso…",
  failed: "Há progresso que ainda só está neste navegador. Vamos tentar guardá-lo outra vez daqui a pouco.",
};

/** Na página Conta: quem tem a sessão iniciada, ou os botões para entrar e criar conta. */
export function SessionPanel() {
  const { status, account, saveStatus, expiredOwner, logout, refresh } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Quando o progresso fica guardado, o erro de antes já não interessa.
  const [lastSaveStatus, setLastSaveStatus] = useState(saveStatus);
  if (lastSaveStatus !== saveStatus) {
    setLastSaveStatus(saveStatus);
    if (saveStatus === "saved") setError(null);
  }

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
          site: o progresso fica neste navegador e, se tiveres conta, vai para lá quando houver ligação.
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
        {expiredOwner !== null && (
          <p className="session-panel__text" role="status">
            A tua sessão terminou e há progresso por guardar. Entra outra vez como{" "}
            <strong className="session-panel__user">{expiredOwner}</strong> para não o perderes.
          </p>
        )}
        <p className="session-panel__text">
          Não é obrigatório. Com uma conta, as tuas aulas e medalhas aparecem em qualquer computador onde entres. O que
          já fizeste neste navegador junta-se à conta.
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
      <p className="session-panel__text" role="status">
        {SAVE_STATUS_TEXT[saveStatus]}
      </p>
      <p className="session-panel__text">
        Ao terminares a sessão, o teu progresso sai deste navegador, mas continua na conta.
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
