import { Link, useParams } from "react-router-dom";
import type { ReactNode } from "react";
import { Button } from "../components/Button";
import { PageTitle } from "../components/PageTitle";
import { SectionTitle } from "../components/SectionTitle";
import { Certificate } from "../components/achievements/Certificate";
import { useAchievements } from "../hooks/useAchievements";
import { useProfile } from "../hooks/useProfile";
import { useAllProgress } from "../hooks/useGlobalProgress";
import { courses } from "../data/courses";
import { getCoursePath } from "../data/coursePaths";
import { getCertificateInfo } from "../utils/achievements";
import "../styles/Estilo-conquistas/CertificatePage.css";

/**
 * Página do certificado de um percurso (`/certificado/:pathId`, Fase 9).
 * Só mostra o documento quando o percurso existe e está concluído e o
 * utilizador já definiu o nome na Conta; caso contrário mostra uma
 * mensagem clara com a ligação certa. O botão "Imprimir certificado"
 * usa `window.print()` — sem bibliotecas externas (o CSS de impressão
 * prepara a página A4 horizontal, sempre em modo claro).
 */
export function CertificatePage() {
  const { pathId } = useParams<{ pathId: string }>();
  const { profile } = useProfile();
  const progressByPathId = useAllProgress();
  const { pathCompletionDates } = useAchievements();

  const coursePath = pathId === undefined ? undefined : getCoursePath(pathId);
  const course = pathId === undefined ? undefined : courses.find((candidate) => candidate.id === pathId);
  const info = pathId === undefined ? undefined : getCertificateInfo(pathId, progressByPathId, pathCompletionDates);
  const name = profile?.name.trim() ?? "";

  let content: ReactNode;
  if (coursePath === undefined || course === undefined || info === undefined) {
    content = (
      <div className="certificate-page__notice">
        <p>Não existe nenhum percurso com este endereço.</p>
        <Link to="/conquistas" className="certificate-page__notice-link">
          ← Voltar às conquistas
        </Link>
      </div>
    );
  } else if (!info.available) {
    content = (
      <div className="certificate-page__notice">
        <p>
          Ainda não concluíste o percurso <strong>{course.title}</strong>. O certificado aparece quando
          concluíres todas as aulas.
        </p>
        <Link to="/conquistas" className="certificate-page__notice-link">
          ← Voltar às conquistas
        </Link>
      </div>
    );
  } else if (name === "") {
    content = (
      <div className="certificate-page__notice">
        <p>
          Falta o teu nome. Escreve-o na página Conta e depois volta aqui para veres o certificado.
        </p>
        <Link to="/conta" className="certificate-page__notice-link">
          Escrever o nome na Conta →
        </Link>
      </div>
    );
  } else {
    content = (
      <>
        <Certificate name={name} pathTitle={course.title} completedAt={info.completedAt} />
        <div className="certificate-page__actions">
          <Button onClick={(): void => window.print()}>Imprimir certificado</Button>
          <Link to="/conquistas" className="certificate-page__back">
            ← Voltar às conquistas
          </Link>
        </div>
      </>
    );
  }

  const pageTitle = course?.title !== undefined ? `Certificado: ${course.title}` : "Certificado";

  return (
    <section className="section certificate-page" aria-labelledby="certificate-page-title">
      <PageTitle title={pageTitle} />
      <div className="container">
        <SectionTitle
          id="certificate-page-title"
          headingLevel={course !== undefined && info?.available === true && name !== "" ? "h2" : "h1"}
          align="left"
          eyebrow="Conquistas"
          title={pageTitle}
          description="Podes imprimi-lo. Para o guardares em PDF, escolhe Guardar como PDF na janela de impressão."
        />
        {content}
      </div>
    </section>
  );
}
