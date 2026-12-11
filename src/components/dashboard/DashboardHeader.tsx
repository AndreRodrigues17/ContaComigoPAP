import { Link } from "react-router-dom";
import type { UserProfile } from "../../types";
import "../../styles/Estilo-dashboard/DashboardHeader.css";

type DashboardHeaderProps = {
  profile: UserProfile | null;
};

/**
 * Cabeçalho do Dashboard (Fase 10): "Olá, {nome}" (o nome é sempre texto
 * simples) ou "Olá" com convite a criar perfil, e uma frase encorajadora
 * curta. Sem competição nem comparação — o ritmo é o de cada um.
 */
export function DashboardHeader({ profile }: DashboardHeaderProps) {
  const name = profile?.name.trim() ?? "";

  return (
    <header className="dashboard-header">
      <h1 className="dashboard-header__title">
        {name !== "" ? (
          <>
            Olá, <span className="dashboard-header__name">{name}</span> 👋
          </>
        ) : (
          "Olá 👋"
        )}
      </h1>
      <p className="dashboard-header__subtitle">
        {name !== "" ? (
          <>Aqui está o teu resumo — cada passo que deste conta, e o próximo está a um clique.</>
        ) : (
          <>
            Este é o teu resumo. Para o personalizar,{" "}
            <Link to="/conta" className="dashboard-header__profile-link">
              cria o teu perfil na Conta
            </Link>
            .
          </>
        )}
      </p>
    </header>
  );
}
