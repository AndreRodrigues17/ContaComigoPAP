import { useId, useState, type FormEvent } from "react";
import type { Course, UserProfile } from "../../types";
import { validateProfileName } from "../../utils/profileValidation";
import { PROFILE_NAME_MAX_LENGTH } from "../../hooks/useProfile";
import "../../styles/Estilo-conta/ProfileForm.css";

type ProfileFormProps = {
  profile: UserProfile | null;
  courses: Course[];
  /** Guarda o perfil; devolve a mensagem de erro, ou `null` se ficou guardado. */
  onSave: (input: { name: string; preferredPathId: string | null }) => Promise<string | null>;
};

/**
 * Formulário do perfil (Fase 8): nome + percurso preferido. Guarda no
 * navegador ou, com sessão iniciada, também na conta.
 * O nome é sempre mostrado como texto simples nesta e nas outras páginas
 * (nunca inserido como HTML), para não haver risco de XSS.
 *
 * Quando o perfil é substituído por fora (ex.: importação de dados), o
 * componente pai (`Account.tsx`) força a reinicialização deste formulário
 * através de uma `key` diferente, em vez de sincronizar o estado num efeito.
 */
export function ProfileForm({ profile, courses, onSave }: ProfileFormProps) {
  const [name, setName] = useState(profile?.name ?? "");
  const [preferredPathId, setPreferredPathId] = useState<string>(profile?.preferredPathId ?? "");
  const [error, setError] = useState<string | null>(null);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const nameId = useId();
  const pathId = useId();
  const errorId = useId();

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    const validationError = validateProfileName(name);
    if (validationError !== null) {
      setError(validationError);
      setSavedMessage(null);
      return;
    }
    setError(null);
    setSavedMessage(null);
    setBusy(true);
    const saveError = await onSave({
      name: name.trim(),
      preferredPathId: preferredPathId === "" ? null : preferredPathId,
    });
    setBusy(false);
    if (saveError !== null) {
      setError(saveError);
      return;
    }
    setSavedMessage(profile === null ? "Perfil criado. Já podes escolher um percurso." : "Perfil atualizado.");
  };

  const orderedCourses = [...courses].sort((a, b) => a.order - b.order);

  return (
    <form className="profile-form" onSubmit={handleSubmit} noValidate>
      {profile === null && (
        <p className="profile-form__invite">
          Ainda não tens um perfil guardado neste navegador. Cria um para o site te tratar pelo nome e para o certificado sair com ele.
        </p>
      )}

      <div className="profile-form__field">
        <label className="profile-form__label" htmlFor={nameId}>
          O teu nome
        </label>
        <input
          id={nameId}
          type="text"
          className={`profile-form__input ${error !== null ? "profile-form__input--error" : ""}`}
          value={name}
          maxLength={PROFILE_NAME_MAX_LENGTH + 10}
          onChange={(event) => {
            setName(event.target.value);
            setError(null);
            setSavedMessage(null);
          }}
          placeholder="Ex.: Marta"
          aria-invalid={error !== null}
          aria-describedby={error !== null ? errorId : undefined}
        />
        {error !== null && (
          <p className="profile-form__error" id={errorId} role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="profile-form__field">
        <label className="profile-form__label" htmlFor={pathId}>
          Percurso preferido
        </label>
        <select
          id={pathId}
          className="profile-form__select"
          value={preferredPathId}
          onChange={(event) => {
            setPreferredPathId(event.target.value);
            setSavedMessage(null);
          }}
        >
          <option value="">Sem preferência</option>
          {orderedCourses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      <div className="profile-form__actions">
        <button type="submit" className="btn btn--primary btn--sm" disabled={busy}>
          Guardar perfil
        </button>
        <p className="profile-form__status" aria-live="polite">
          {savedMessage}
        </p>
      </div>
    </form>
  );
}
