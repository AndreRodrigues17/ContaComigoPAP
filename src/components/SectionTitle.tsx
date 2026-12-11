import "../styles/Estilo-elementos-interface/SectionTitle.css";

type SectionTitleProps = {
  /** Pequeno rótulo por cima do título (ex.: "Percursos"). */
  eyebrow?: string;
  title: string;
  /** Texto de apoio por baixo do título. */
  description?: string;
  align?: "left" | "center";
  /** Nível do cabeçalho: h1 para o título principal da página, h2 nas secções. */
  headingLevel?: "h1" | "h2";
  /** Id aplicado ao cabeçalho (para aria-labelledby da secção). */
  id?: string;
};

/**
 * Cabeçalho reutilizável de secção: rótulo + título + descrição.
 */
export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
  headingLevel = "h2",
  id,
}: SectionTitleProps) {
  const Heading: "h1" | "h2" = headingLevel;

  return (
    <div className={`section-title section-title--${align}`}>
      {eyebrow !== undefined && eyebrow !== "" && (
        <p className="section-title__eyebrow">{eyebrow}</p>
      )}
      <Heading className="section-title__title" id={id}>
        {title}
      </Heading>
      {description !== undefined && description !== "" && (
        <p className="section-title__description">{description}</p>
      )}
    </div>
  );
}
