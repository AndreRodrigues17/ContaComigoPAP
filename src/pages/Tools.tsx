import { SectionTitle } from "../components/SectionTitle";
import { ToolCard } from "../components/ToolCard";
import { tools } from "../data/tools";
import "../styles/Estilo-paginas/Tools.css";

/**
 * Página Ferramentas: lista os 7 simuladores disponíveis a partir dos
 * dados tipados. Cada cartão liga à sua página em `/ferramentas/:toolId`.
 */
export function Tools() {
  return (
    <section className="section" aria-labelledby="ferramentas-page-title">
      <div className="container">
        <SectionTitle
          id="ferramentas-page-title"
          headingLevel="h1"
          eyebrow="Ferramentas"
          title="Aprende na prática"
          description="Calculadoras e simuladores simples para experimentares conceitos financeiros reais com os teus próprios números."
        />
        <div className="tools-grid">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
        <p className="page-note">
          Os simuladores são independentes dos percursos: podes usá-los a qualquer momento, sem afetar o teu progresso.
        </p>
      </div>
    </section>
  );
}
