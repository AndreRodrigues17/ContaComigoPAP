import { useRef, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { PageTitle } from "../components/PageTitle";
import { SectionTitle } from "../components/SectionTitle";
import { AuthField } from "../components/account/AuthField";
import { useSession } from "../hooks/useSession";
import type { ApiError } from "../utils/api";

/** Página "Entrar": iniciar sessão com o nome de utilizador e a palavra-passe. */
export function Login() {
  const { status, login } = useSession();
  const formRef = useRef<HTMLFormElement>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [busy, setBusy] = useState(false);

  if (status === "signed-in") return <Navigate to="/conta" replace />;

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setBusy(true);
    setError(null);
    const result = await login(username.trim(), password);
    setBusy(false);
    setError(result);
    if (result?.field !== undefined) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${result.field}"]`)?.focus();
    }
  };

  const errorFor = (field: string): string | undefined => (error?.field === field ? error.message : undefined);

  return (
    <section className="section" aria-labelledby="entrar-title">
      <PageTitle title="Entrar" />
      <div className="container">
        <SectionTitle
          id="entrar-title"
          headingLevel="h1"
          align="left"
          eyebrow="Conta"
          title="Entrar na tua conta"
          description="Usa o nome de utilizador e a palavra-passe que escolheste."
        />
        <form className="profile-form" ref={formRef} onSubmit={handleSubmit} noValidate>
          <AuthField
            label="Nome de utilizador"
            name="nomeUtilizador"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onValueChange={setUsername}
            error={errorFor("nomeUtilizador")}
          />
          <AuthField
            label="Palavra-passe"
            name="palavraPasse"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onValueChange={setPassword}
            error={errorFor("palavraPasse")}
          />
          <label className="auth-form__check">
            <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
            Mostrar palavra-passe
          </label>
          {error !== null && error.field === undefined && (
            <p className="profile-form__error" role="alert">
              {error.message}
            </p>
          )}
          <div className="profile-form__actions">
            <button type="submit" className="btn btn--primary" disabled={busy || status === "checking"}>
              {busy ? "A entrar…" : "Entrar"}
            </button>
          </div>
          <p>
            Ainda não tens conta?{" "}
            <Link to="/criar-conta" className="auth-form__link">
              Criar conta
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
