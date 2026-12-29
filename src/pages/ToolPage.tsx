import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { PageTitle } from "../components/PageTitle";
import { SectionTitle } from "../components/SectionTitle";
import { NotFound } from "./NotFound";
import { tools } from "../data/tools";
import { getToolComponent } from "../data/toolRegistry";
import { recordToolUse } from "../utils/toolsUsed";
import { recordActivityToday } from "../utils/activityDays";
import "../styles/Estilo-paginas/ToolPage.css";

/**
 * Página parametrizada de um simulador (ex.: /ferramentas/juros-compostos).
 * Uma única página serve os 7 simuladores: escolhe o componente certo a
 * partir de `getToolComponent(toolId)` — nunca uma cadeia de `if`.
 * Um `toolId` inexistente (ou ainda "coming-soon") mostra a página 404.
 * O componente é resolvido com `useMemo` (a mesma referência já registada
 * em `TOOL_COMPONENTS`, nunca criada de novo): evita recriar a árvore do
 * simulador — e o seu estado interno — em cada re-render da página.
 */
export function ToolPage() {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = toolId === undefined ? undefined : tools.find((item) => item.id === toolId);
  const ToolComponent = useMemo(() => (toolId === undefined ? undefined : getToolComponent(toolId)), [toolId]);

  // Registo discreto da utilização do simulador (Fase 9, medalhas): não
  // altera nenhum comportamento — só anota o id em `contacomigo:tools-used` e o dia.
  useEffect(() => {
    if (tool !== undefined && tool.status === "available") {
      recordToolUse(tool.id);
      recordActivityToday();
    }
  }, [tool]);

  if (tool === undefined || tool.status !== "available" || ToolComponent === undefined) {
    return <NotFound />;
  }

  return (
    <section className="section tool-page" aria-labelledby="tool-page-title">
      <PageTitle title={tool.title} />
      <div className="container">
        <Link to="/ferramentas" className="tool-page__back">
          ← Voltar às ferramentas
        </Link>
        <SectionTitle
          id="tool-page-title"
          headingLevel="h1"
          eyebrow={tool.recommendedLevel}
          title={tool.title}
          description={tool.description}
          align="left"
        />
        {/* oxlint-disable-next-line react/static-components -- resolvido a partir de um mapa fixo (TOOL_COMPONENTS), nunca criado de novo. */}
        <ToolComponent />
      </div>
    </section>
  );
}
