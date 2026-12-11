import type { Example } from "../types";
import "../styles/Estilo-cartoes-exemplos/ExampleCard.css";

type ExampleCardProps = {
  example: Example;
};

/**
 * Cartão de um exemplo do dia a dia usado para ilustrar a lição.
 */
export function ExampleCard({ example }: ExampleCardProps) {
  return (
    <article className="example-card">
      <p className="example-card__title">{example.title}</p>
      <p className="example-card__text">{example.text}</p>
    </article>
  );
}
