/**
 * Cria `base-de-dados/medalhas.sql` a partir das medalhas do site
 * (`src/data/achievements.ts`), para a base de dados ter sempre as mesmas.
 * Corre-se com `npm run medalhas`, na pasta do site, quando uma medalha muda.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const FICHEIRO = fileURLToPath(new URL("../base-de-dados/medalhas.sql", import.meta.url));
const SITE = fileURLToPath(new URL("../..", import.meta.url));

/** O que interessa de `AchievementDefinition`. As regras são funções e ficam no site. */
type Medalha = {
  id: string;
  title: string;
  description: string;
  condition: string;
  category: string;
  pathId?: string;
  difficulty: string;
  target: number;
  retired?: boolean;
};

function texto(valor: string): string {
  return `'${valor.replaceAll("\\", "\\\\").replaceAll("'", "''")}'`;
}

// O texto das aulas é lido com o `DOMParser` do navegador, que não existe aqui.
// As medalhas só precisam do número de aulas, por isso serve um sem conteúdo.
Object.assign(globalThis, {
  DOMParser: class {
    parseFromString() {
      return { body: { children: [] } };
    }
  },
});

// O Vite sabe abrir os ficheiros do site, que importam outros sem extensão.
const vite = await createServer({
  root: SITE,
  server: { middlewareMode: true, ws: false },
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true },
});

try {
  const dados = await vite.ssrLoadModule("/src/data/achievements.ts");
  const medalhas: Medalha[] = dados.achievementDefinitions;
  const dificuldades: Record<string, string> = dados.DIFFICULTY_LABELS;
  const grupos = new Map<string, string>(
    dados.GENERAL_CATEGORIES.map((grupo: { id: string; label: string }) => [grupo.id, grupo.label]),
  );

  const linhas = medalhas.map((medalha, indice) => {
    const grupo = medalha.category === "path" ? "Percurso" : grupos.get(medalha.category);
    const dificuldade = dificuldades[medalha.difficulty];
    if (grupo === undefined || dificuldade === undefined) throw new Error(`Medalha por classificar: ${medalha.id}`);
    return `  (${[
      texto(medalha.id),
      texto(medalha.title),
      texto(medalha.description),
      texto(medalha.condition),
      texto(grupo),
      medalha.pathId === undefined ? "NULL" : texto(medalha.pathId),
      texto(dificuldade),
      medalha.target,
      medalha.retired === true ? "TRUE" : "FALSE",
      indice + 1,
    ].join(", ")})`;
  });

  writeFileSync(
    FICHEIRO,
    `-- ContaComigo: todas as medalhas do site.
--
-- Criado por \`npm run medalhas\`: não se altera à mão. Corre-se depois do
-- \`esquema.sql\`, e pode correr-se outra vez sem estragar nada: não mexe nas
-- contas nem nas medalhas que cada uma já ganhou.

USE contacomigo;

-- Catálogo: uma linha por medalha, igual para todas as contas. As medalhas que
-- cada conta ganhou estão em \`medalhas\`.
-- \`medalhas.medalha_id\` não tem chave estrangeira para aqui de propósito: se o
-- site tiver uma medalha nova e este ficheiro ainda não tiver corrido, o
-- progresso da conta continua a ser guardado.
CREATE TABLE IF NOT EXISTS catalogo_medalhas (
  id                VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  titulo            VARCHAR(100) NOT NULL,
  -- Texto mostrado depois de ganha, e o que é preciso fazer para a ganhar.
  descricao         VARCHAR(255) NOT NULL,
  condicao          VARCHAR(255) NOT NULL,
  grupo             VARCHAR(40)  NOT NULL,
  -- Só nas medalhas de um percurso. NULL = medalha geral.
  percurso_id       VARCHAR(40)  CHARACTER SET ascii COLLATE ascii_bin NULL,
  dificuldade       ENUM('Fácil', 'Média', 'Difícil') NOT NULL,
  -- Quantas aulas, dias, respostas, etc. são precisos.
  meta              INT UNSIGNED NOT NULL,
  -- Já não se pode ganhar, mas quem a tem não a perde.
  retirada          BOOLEAN      NOT NULL DEFAULT FALSE,
  -- Ordem em que aparece no site.
  ordem             INT UNSIGNED NOT NULL,
  PRIMARY KEY (id)
) ENGINE = InnoDB;

INSERT INTO catalogo_medalhas
  (id, titulo, descricao, condicao, grupo, percurso_id, dificuldade, meta, retirada, ordem)
VALUES
${linhas.join(",\n")}
AS nova
ON DUPLICATE KEY UPDATE
  titulo = nova.titulo,
  descricao = nova.descricao,
  condicao = nova.condicao,
  grupo = nova.grupo,
  percurso_id = nova.percurso_id,
  dificuldade = nova.dificuldade,
  meta = nova.meta,
  retirada = nova.retirada,
  ordem = nova.ordem;

-- Todas as medalhas de cada conta, ganhas ou por ganhar. É uma vista: junta as
-- tabelas quando se consulta e não guarda nada, por isso está sempre certa.
-- As retiradas só aparecem a quem as ganhou.
CREATE OR REPLACE SQL SECURITY INVOKER VIEW medalhas_por_conta AS
SELECT
  utilizadores.id AS utilizador_id,
  utilizadores.nome_utilizador,
  catalogo_medalhas.ordem,
  catalogo_medalhas.id AS medalha_id,
  catalogo_medalhas.titulo,
  catalogo_medalhas.grupo,
  catalogo_medalhas.percurso_id,
  catalogo_medalhas.dificuldade,
  -- O COLLATE deixa filtrar por \`ganha = 'Sim'\` a partir de qualquer programa.
  IF(medalhas.medalha_id IS NULL, 'Não', 'Sim') COLLATE utf8mb4_0900_ai_ci AS ganha,
  medalhas.ganha_em
FROM utilizadores
CROSS JOIN catalogo_medalhas
LEFT JOIN medalhas
  ON medalhas.utilizador_id = utilizadores.id AND medalhas.medalha_id = catalogo_medalhas.id
WHERE NOT catalogo_medalhas.retirada OR medalhas.medalha_id IS NOT NULL;
`,
  );
  console.log(`${medalhas.length} medalhas escritas em servidor/base-de-dados/medalhas.sql.`);
} finally {
  await vite.close();
}
