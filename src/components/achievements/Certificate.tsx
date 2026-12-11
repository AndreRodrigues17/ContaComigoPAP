import { formatUnlockedDate } from "../../utils/achievements";
import "../../styles/Estilo-conquistas/Certificate.css";

type CertificateProps = {
  /** Nome do utilizador — renderizado SEMPRE como texto simples (nunca HTML). */
  name: string;
  pathTitle: string;
  /** Data (ISO) de conclusão do percurso. */
  completedAt: string | null;
};

/**
 * Documento imprimível do certificado de conclusão de um percurso (Fase 9).
 * Sóbrio, sem parecer um diploma oficial: inclui sempre a nota de que é um
 * registo educativo de participação, sem valor oficial nem académico.
 * O nome é texto simples (React escapa-o), pelo que HTML num nome aparece
 * literalmente, nunca é interpretado.
 */
export function Certificate({ name, pathTitle, completedAt }: CertificateProps) {
  return (
    <article className="certificate" aria-labelledby="certificate-title">
      <header className="certificate__header">
        <p className="certificate__brand">
          Conta<span className="certificate__brand-accent">Comigo</span>
        </p>
        <h1 className="certificate__title" id="certificate-title">
          Certificado de Conclusão
        </h1>
      </header>

      <div className="certificate__body">
        <p className="certificate__line">Certifica-se que</p>
        <p className="certificate__name">{name}</p>
        <p className="certificate__line">
          concluiu todos os módulos do percurso de literacia financeira
        </p>
        <p className="certificate__path">{pathTitle}</p>
        {completedAt !== null && (
          <p className="certificate__date">Data de conclusão: {formatUnlockedDate(completedAt)}</p>
        )}
      </div>

      <footer className="certificate__footer">
        <p>
          Este certificado é um registo educativo de participação no ContaComigo, plataforma local de literacia
          financeira. Não tem valor oficial nem académico.
        </p>
      </footer>
    </article>
  );
}
