import { Button } from "../components/Button";
import "../styles/Estilo-paginas/Account.css";

/**
 * Página 404: apresentada quando o endereço não corresponde a nenhuma página.
 */
export function NotFound() {
  return (
    <section className="section account" aria-labelledby="nao-encontrada-title">
      <div className="container">
        <div className="placeholder">
          <h1 className="placeholder__title" id="nao-encontrada-title">
            <span className="placeholder__code" aria-hidden="true">
              404
            </span>
            Página não encontrada
          </h1>
          <p className="placeholder__text">
            O endereço que procuras não existe ou foi movido. Volta ao início
            e continua a aprender connosco.
          </p>
          <div className="placeholder__actions">
            <Button to="/">Voltar à página inicial</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
