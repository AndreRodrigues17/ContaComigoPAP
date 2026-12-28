import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSession } from "../../hooks/useSession";
import { ConfirmDialog } from "../ConfirmDialog";

/** Fica em `sessionStorage`: o convite volta numa nova visita, não em cada página. */
const INVITE_SEEN_KEY = "contacomigo:account-invite-seen";

/** Páginas que já tratam da conta, onde o convite só estorvava. */
const ACCOUNT_PAGES = ["/criar-conta", "/entrar", "/conta"];

function wasInviteSeen(): boolean {
  try {
    return window.sessionStorage.getItem(INVITE_SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

/**
 * Convite para criar conta, mostrado uma vez por visita a quem entra no site
 * sem sessão iniciada. Com o servidor desligado não aparece, porque nessa
 * altura não dá para criar conta.
 */
export function AccountInvite() {
  const { status } = useSession();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [seen, setSeen] = useState(wasInviteSeen);

  // Quem já entrou na conta não precisa do convite, nem depois de sair.
  if (status === "signed-in" && !seen) setSeen(true);

  useEffect(() => {
    if (!seen) return;
    try {
      window.sessionStorage.setItem(INVITE_SEEN_KEY, "1");
    } catch {
      // Sem armazenamento, o convite só volta a aparecer ao recarregar a página.
    }
  }, [seen]);

  if (seen || status !== "guest" || ACCOUNT_PAGES.includes(pathname)) return null;

  return (
    <ConfirmDialog
      variant="dialog"
      entrance="drop"
      title="Cria a tua conta"
      description="Com uma conta, o teu nome e o teu percurso ficam guardados no site e aparecem em qualquer computador onde entres."
      confirmLabel="Criar conta"
      cancelLabel="Continuar sem conta"
      onConfirm={() => {
        setSeen(true);
        navigate("/criar-conta");
      }}
      onCancel={() => setSeen(true)}
    >
      <p>
        Já tens conta?{" "}
        <Link to="/entrar" onClick={() => setSeen(true)}>
          Entrar
        </Link>
      </p>
    </ConfirmDialog>
  );
}
