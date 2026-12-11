import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Garante que cada navegação para uma nova página começa sempre no topo.
 * O React Router não repõe o scroll automaticamente como uma navegação
 * tradicional de browser faria, por isso ao mudar de rota o conteúdo
 * ficava na mesma posição vertical em que a página anterior tinha ficado.
 * Não interfere com a navegação por âncora (`#id`) dentro da mesma página.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
