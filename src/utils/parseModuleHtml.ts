import type { Example } from "../types";

/**
 * Lê o conteúdo de um módulo escrito em HTML simples (ficheiro `modulo.html`)
 * e transforma-o nos campos tipados usados pelo `Module`/`Lesson`.
 *
 * Formato esperado do ficheiro `modulo.html` (só HTML, sem lógica):
 *
 * ```html
 * <h2>Introdução</h2>
 * <p>Texto de introdução...</p>
 *
 * <h2>Aprender</h2>
 * <p>Primeiro parágrafo da explicação.</p>
 * <p>Segundo parágrafo.</p>
 *
 * <h2>Exemplos</h2>
 * <article>
 *   <h3>Título do exemplo</h3>
 *   <p>Texto do exemplo.</p>
 * </article>
 *
 * <h2>Resumo</h2>
 * <ul>
 *   <li>Ponto-chave 1</li>
 *   <li>Ponto-chave 2</li>
 * </ul>
 *
 * <h2>Conclusão</h2>
 * <p>Mensagem final do módulo.</p>
 * ```
 *
 * Só o texto (parágrafos, títulos de exemplo, itens de lista) precisa de ser
 * editado neste ficheiro — atividades e perguntas continuam no `modulo.ts`.
 */

type ParsedModuleText = {
  intro: string[];
  content: string[];
  examples: Example[];
  summary: string[];
  conclusion: string;
};

type SectionKey = "intro" | "aprender" | "exemplos" | "resumo" | "conclusao";

const SECTION_KEYS: Record<string, SectionKey> = {
  introducao: "intro",
  aprender: "aprender",
  exemplos: "exemplos",
  resumo: "resumo",
  conclusao: "conclusao",
};

/** Remove acentos e normaliza para comparar títulos de secção sem distinguir maiúsculas. */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

/** Gera um id simples e estável a partir de um texto (ex.: título de exemplo). */
function slugify(text: string, fallbackIndex: number): string {
  const slug = normalize(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return slug !== "" ? slug : `exemplo-${fallbackIndex + 1}`;
}

function textOf(node: Element | null): string {
  return (node?.textContent ?? "").trim();
}

/** Extrai o exemplo de um <article>: título no <h3>, texto nos restantes <p>. */
function parseExample(article: Element, index: number): Example {
  const titleNode = article.querySelector("h3");
  const title = textOf(titleNode);
  const paragraphs = Array.from(article.querySelectorAll("p"))
    .map((paragraph) => textOf(paragraph))
    .filter((text) => text !== "");
  return {
    id: slugify(title, index),
    title,
    text: paragraphs.join(" "),
  };
}

/**
 * Faz o parsing do HTML de um módulo. Usa o `DOMParser` nativo do browser
 * (disponível em qualquer ambiente onde a aplicação corre), sem bibliotecas.
 */
export function parseModuleHtml(html: string): ParsedModuleText {
  const document = new DOMParser().parseFromString(html, "text/html");
  const nodes = Array.from(document.body.children);

  const intro: string[] = [];
  const content: string[] = [];
  const examples: Example[] = [];
  const summary: string[] = [];
  const conclusionParts: string[] = [];

  let current: SectionKey | null = null;

  for (const node of nodes) {
    const tagName = node.tagName.toUpperCase();

    if (tagName === "H2") {
      current = SECTION_KEYS[normalize(node.textContent ?? "")] ?? null;
      continue;
    }

    if (current === null) continue;

    switch (current) {
      case "intro": {
        if (tagName === "P") {
          const text = textOf(node);
          if (text !== "") intro.push(text);
        }
        break;
      }
      case "aprender": {
        if (tagName === "P") {
          const text = textOf(node);
          if (text !== "") content.push(text);
        }
        break;
      }
      case "exemplos": {
        if (tagName === "ARTICLE") {
          examples.push(parseExample(node, examples.length));
        }
        break;
      }
      case "resumo": {
        if (tagName === "UL" || tagName === "OL") {
          Array.from(node.querySelectorAll("li")).forEach((item) => {
            const text = textOf(item);
            if (text !== "") summary.push(text);
          });
        }
        break;
      }
      case "conclusao": {
        if (tagName === "P") {
          const text = textOf(node);
          if (text !== "") conclusionParts.push(text);
        }
        break;
      }
    }
  }

  return {
    intro,
    content,
    examples,
    summary,
    conclusion: conclusionParts.join(" "),
  };
}
