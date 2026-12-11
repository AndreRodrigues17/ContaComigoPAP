import "../styles/Estilo-bloco-licao/LessonBlock.css";

type LessonBlockProps = {
  content: string[];
  /** "intro" dá um destaque diferente ao bloco de introdução do módulo. */
  variant?: "content" | "intro";
};

/**
 * Bloco de explicação da lição: parágrafos curtos, um por ideia.
 */
export function LessonBlock({ content, variant = "content" }: LessonBlockProps) {
  return (
    <div className={`lesson-block lesson-block--${variant}`}>
      {content.map((paragraph, index) => (
        <p className="lesson-block__paragraph" key={index}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}
