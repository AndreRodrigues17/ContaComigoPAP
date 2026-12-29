import { useId, useRef, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { PageTitle } from "../components/PageTitle";
import { SectionTitle } from "../components/SectionTitle";
import { AuthField } from "../components/account/AuthField";
import { courses } from "../data/courses";
import { PROFILE_NAME_MAX_LENGTH, useProfile } from "../hooks/useProfile";
import { useSession } from "../hooks/useSession";
import { validateProfileName } from "../utils/profileValidation";

type FieldName = "nome" | "nomeUtilizador" | "percursoId" | "palavraPasse" | "confirmacao";
type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ["nome", "nomeUtilizador", "percursoId", "palavraPasse", "confirmacao"];
const ORDERED_COURSES = [...courses].sort((a, b) => a.order - b.order);

/** As mesmas regras do servidor (`servidor/src/validacao.ts`), para avisar antes de enviar. */
function validate(values: Values): Errors {
  const errors: Errors = {};
  const nameError = validateProfileName(values.nome);
  if (nameError !== null) errors.nome = nameError;
  if (!/^[A-Za-z0-9._-]{3,30}$/.test(values.nomeUtilizador.trim())) {
    errors.nomeUtilizador = "Usa 3 a 30 caracteres: letras sem acentos, números, ponto, hífen ou _.";
  }
  if (values.percursoId === "") errors.percursoId = "Escolhe um percurso.";
  if (values.palavraPasse.length < 8) errors.palavraPasse = "A palavra-passe tem de ter pelo menos 8 caracteres.";
  else if (values.palavraPasse !== values.confirmacao) errors.confirmacao = "As duas palavras-passe não são iguais.";
  return errors;
}

/** Página "Criar conta": sem email, só com o que o site precisa. */
export function Register() {
  const { status, register } = useSession();
  const { profile } = useProfile();
  const formRef = useRef<HTMLFormElement>(null);
  const pathId = useId();
  const [values, setValues] = useState<Values>({
    // Quem já tinha um perfil neste navegador não o volta a escrever.
    nome: profile?.name ?? "",
    nomeUtilizador: "",
    percursoId: profile?.preferredPathId ?? "",
    palavraPasse: "",
    confirmacao: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  if (status === "signed-in") return <Navigate to="/conta" replace />;

  const change = (field: FieldName) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const showErrors = (next: Errors): void => {
    setErrors(next);
    const first = FIELD_ORDER.find((field) => next[field] !== undefined);
    if (first !== undefined) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setFormError(null);
    const found = validate(values);
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    const error = await register({
      nome: values.nome.trim(),
      nomeUtilizador: values.nomeUtilizador.trim(),
      percursoId: values.percursoId,
      palavraPasse: values.palavraPasse,
    });
    setBusy(false);
    if (error === null) return;
    if (error.field === undefined) setFormError(error.message);
    else showErrors({ [error.field]: error.message });
  };

  const passwordType = showPassword ? "text" : "password";

  return (
    <section className="section" aria-labelledby="criar-conta-title">
      <PageTitle title="Criar conta" />
      <div className="container">
        <SectionTitle
          id="criar-conta-title"
          headingLevel="h1"
          align="left"
          eyebrow="Conta"
          title="Criar conta"
          description="É grátis e não pedimos email. O que já fizeste neste navegador sem conta passa para ela."
        />
        <form className="profile-form" ref={formRef} onSubmit={handleSubmit} noValidate>
          <AuthField
            label="O teu nome"
            name="nome"
            hint="É o que aparece no site e no certificado."
            autoComplete="given-name"
            maxLength={PROFILE_NAME_MAX_LENGTH}
            value={values.nome}
            onValueChange={change("nome")}
            error={errors.nome}
          />
          <AuthField
            label="Nome de utilizador"
            name="nomeUtilizador"
            hint="Serve para entrares. Letras sem acentos, números, ponto, hífen ou _."
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={30}
            value={values.nomeUtilizador}
            onValueChange={change("nomeUtilizador")}
            error={errors.nomeUtilizador}
          />
          <div className="profile-form__field">
            <label className="profile-form__label" htmlFor={pathId}>
              O teu percurso
            </label>
            <select
              id={pathId}
              name="percursoId"
              className={`profile-form__select ${errors.percursoId !== undefined ? "profile-form__input--error" : ""}`}
              value={values.percursoId}
              onChange={(event) => change("percursoId")(event.target.value)}
              aria-invalid={errors.percursoId !== undefined}
              aria-describedby={errors.percursoId !== undefined ? `${pathId}-error` : undefined}
            >
              <option value="">Escolhe um percurso</option>
              {ORDERED_COURSES.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
            {errors.percursoId !== undefined && (
              <p className="profile-form__error" id={`${pathId}-error`} role="alert">
                {errors.percursoId}
              </p>
            )}
          </div>
          <AuthField
            label="Palavra-passe"
            name="palavraPasse"
            hint="Pelo menos 8 caracteres. Não uses a mesma de outros sites."
            type={passwordType}
            autoComplete="new-password"
            maxLength={200}
            value={values.palavraPasse}
            onValueChange={change("palavraPasse")}
            error={errors.palavraPasse}
          />
          <AuthField
            label="Repete a palavra-passe"
            name="confirmacao"
            type={passwordType}
            autoComplete="new-password"
            maxLength={200}
            value={values.confirmacao}
            onValueChange={change("confirmacao")}
            error={errors.confirmacao}
          />
          <label className="auth-form__check">
            <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
            Mostrar palavra-passe
          </label>
          <p className="profile-form__invite">
            Guarda bem a palavra-passe. Como não pedimos email, não há forma de a recuperar se te esqueceres.
          </p>
          {formError !== null && (
            <p className="profile-form__error" role="alert">
              {formError}
            </p>
          )}
          <div className="profile-form__actions">
            <button type="submit" className="btn btn--primary" disabled={busy || status === "checking"}>
              {busy ? "A criar a conta…" : "Criar conta"}
            </button>
          </div>
          <p>
            Já tens conta?{" "}
            <Link to="/entrar" className="auth-form__link">
              Entrar
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}
