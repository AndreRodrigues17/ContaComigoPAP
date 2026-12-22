import { useEffect } from "react";

const SITE_TITLE = "ContaComigo: literacia financeira";

type PageTitleProps = {
  /** Nome da página (ex.: "Percursos"). Sem ele fica o título geral do site. */
  title?: string;
};

/** Põe o nome da página no separador do browser. Não mostra nada no ecrã. */
export function PageTitle({ title }: PageTitleProps) {
  useEffect(() => {
    document.title = title !== undefined ? `${title} · ContaComigo` : SITE_TITLE;
    return () => {
      document.title = SITE_TITLE;
    };
  }, [title]);

  return null;
}
