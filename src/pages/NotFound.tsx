import { Button } from "../components/Button";
import { PageTitle } from "../components/PageTitle";
import "../styles/Estilo-paginas/Account.css";

/**
 * Página 404: apresentada quando o endereço não corresponde a nenhuma página.
 */
export function NotFound() {
  return (
    <section className="section" aria-labelledby="nao-encontrada-title">
      <PageTitle title="Página não encontrada" />
      <div className="container">
        <div className="placeholder">
          <h1 className="placeholder__title" id="nao-encontrada-title">
            <span className="placeholder__code" aria-hidden="true">
              404
            </span>
            Página não encontrada
          </h1>
          <p className="placeholder__text">
            A página que procuras não existe ou mudou de sítio. Volta ao início
            ou escolhe um percurso no menu.
          </p>
          <div className="placeholder__actions">
            <Button to="/">Voltar à página inicial</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
