import type { LessonContentBlock } from "../types";
import "../styles/Estilo-bloco-licao/LessonBlock.css";

type LessonBlockProps = {
  content: string[];
  /** Aulas longas: títulos, listas e tabelas. Quando existe, mostra-se em vez de `content`. */
  blocks?: LessonContentBlock[];
  /** "intro" dá um destaque diferente ao bloco de introdução do módulo. */
  variant?: "content" | "intro";
};

/** Uma tabela só com texto. O invólucro deixa-a rolar na horizontal em ecrãs estreitos, também com o teclado. */
function LessonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="lesson-block__table-wrap" tabIndex={0} role="region" aria-label="Tabela, desliza para os lados se não couber">
      <table className="lesson-block__table">
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th scope="col" key={index}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * Bloco de explicação da lição: parágrafos curtos, um por ideia. As aulas
 * longas podem ter também títulos (h3), listas e tabelas.
 */
export function LessonBlock({ content, blocks, variant = "content" }: LessonBlockProps) {
  return (
    <div className={`lesson-block lesson-block--${variant}`}>
      {blocks === undefined
        ? content.map((paragraph, index) => (
            <p className="lesson-block__paragraph" key={index}>
              {paragraph}
            </p>
          ))
        : blocks.map((block, index) => {
            switch (block.type) {
              case "heading":
                return (
                  <h3 className="lesson-block__heading" key={index}>
                    {block.text}
                  </h3>
                );
              case "paragraph":
                return (
                  <p className="lesson-block__paragraph" key={index}>
                    {block.text}
                  </p>
                );
              case "list": {
                const List = block.ordered ? "ol" : "ul";
                return (
                  <List className="lesson-block__list" key={index}>
                    {block.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </List>
                );
              }
              case "table":
                return <LessonTable headers={block.headers} rows={block.rows} key={index} />;
            }
          })}
    </div>
  );
}
