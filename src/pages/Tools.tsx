import { SectionTitle } from "../components/SectionTitle";
import { ToolCard } from "../components/ToolCard";
import { tools } from "../data/tools";
import { PageTitle } from "../components/PageTitle";
import "../styles/Estilo-paginas/Courses.css";

/**
 * Página Ferramentas: lista os 7 simuladores disponíveis a partir dos
 * dados tipados. Cada cartão liga à sua página em `/ferramentas/:toolId`.
 */
export function Tools() {
  return (
    <section className="section" aria-labelledby="ferramentas-page-title">
      <PageTitle title="Ferramentas" />
      <div className="container">
        <SectionTitle
          id="ferramentas-page-title"
          headingLevel="h1"
          eyebrow="Ferramentas"
          title="Escolhe um simulador"
          description="Muda os valores à vontade. Nada do que escreves sai do teu navegador."
        />
        <div className="ledger">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} headingLevel="h2" />
          ))}
        </div>
        <p className="page-note">
          Os simuladores são independentes dos percursos: podes usá-los a qualquer momento, sem afetar o teu progresso.
        </p>
      </div>
    </section>
  );
}
