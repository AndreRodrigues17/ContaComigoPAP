-- ContaComigo: esquema da base de dados (MySQL 8).
--
-- Aqui só ficam dados dos utilizadores. A lista de todas as medalhas está em
-- `medalhas.sql`, que se corre a seguir. Os textos das aulas, as perguntas e
-- as regras das medalhas continuam em `src/data/`. Por isso `percurso_id`,
-- `aula_id`, `medalha_id`, etc. são os ids usados nesses ficheiros, e o
-- servidor confirma o percurso e o formato dos ids antes de os gravar.
--
-- As datas com hora são guardadas em UTC (o servidor liga-se com o fuso +00:00).

CREATE DATABASE IF NOT EXISTS contacomigo
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE contacomigo;

-- Contas. A palavra-passe nunca é guardada, só o seu hash.
CREATE TABLE utilizadores (
  id                INT UNSIGNED NOT NULL AUTO_INCREMENT,
  -- Usado para iniciar sessão. Maiúsculas e minúsculas contam como iguais.
  nome_utilizador   VARCHAR(30)  NOT NULL,
  palavra_passe_hash VARCHAR(255) NOT NULL,
  -- Nome mostrado no site e no certificado (30 caracteres, como na página Conta).
  nome              VARCHAR(30)  NOT NULL,
  -- Percurso escolhido. Decide que medalhas aparecem primeiro.
  percurso_id       VARCHAR(40)  CHARACTER SET ascii COLLATE ascii_bin NULL,
  criado_em         DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  atualizado_em     DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  PRIMARY KEY (id),
  UNIQUE KEY uq_nome_utilizador (nome_utilizador)
) ENGINE = InnoDB;

-- Sessões iniciadas. Terminar sessão apaga a linha.
CREATE TABLE sessoes (
  -- SHA-256 do código que está no cookie: quem ler a tabela não consegue entrar.
  codigo_hash       CHAR(64)     CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  utilizador_id     INT UNSIGNED NOT NULL,
  criada_em         DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  expira_em         DATETIME     NOT NULL,
  PRIMARY KEY (codigo_hash),
  KEY idx_sessoes_utilizador (utilizador_id),
  KEY idx_sessoes_expira (expira_em),
  CONSTRAINT fk_sessoes_utilizador FOREIGN KEY (utilizador_id)
    REFERENCES utilizadores (id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- Aulas começadas ou concluídas. Uma aula por começar não tem linha.
-- Reiniciar um percurso é apagar daqui as aulas desse percurso: as atividades
-- e as respostas vão atrás.
CREATE TABLE aulas (
  utilizador_id     INT UNSIGNED NOT NULL,
  percurso_id       VARCHAR(40)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  aula_id           VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  concluida         BOOLEAN      NOT NULL DEFAULT FALSE,
  -- Pode ser NULL numa aula concluída: o progresso antigo nem sempre tem data.
  concluida_em      DATETIME     NULL,
  PRIMARY KEY (utilizador_id, percurso_id, aula_id),
  CONSTRAINT fk_aulas_utilizador FOREIGN KEY (utilizador_id)
    REFERENCES utilizadores (id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- Atividades feitas em cada aula.
CREATE TABLE atividades (
  utilizador_id     INT UNSIGNED NOT NULL,
  percurso_id       VARCHAR(40)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  aula_id           VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  atividade_id      VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  concluida         BOOLEAN      NOT NULL DEFAULT FALSE,
  PRIMARY KEY (utilizador_id, percurso_id, aula_id, atividade_id),
  CONSTRAINT fk_atividades_aula FOREIGN KEY (utilizador_id, percurso_id, aula_id)
    REFERENCES aulas (utilizador_id, percurso_id, aula_id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- Uma linha por pergunta respondida, e não por tentativa.
-- "Certa à primeira" é: certa = TRUE e erros = 0.
CREATE TABLE respostas (
  utilizador_id     INT UNSIGNED NOT NULL,
  percurso_id       VARCHAR(40)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  aula_id           VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  pergunta_id       VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  certa             BOOLEAN      NOT NULL DEFAULT FALSE,
  -- Vezes que errou. NULL = não se sabe (respostas dadas antes de haver contas).
  erros             INT UNSIGNED NULL DEFAULT 0,
  PRIMARY KEY (utilizador_id, percurso_id, aula_id, pergunta_id),
  CONSTRAINT fk_respostas_aula FOREIGN KEY (utilizador_id, percurso_id, aula_id)
    REFERENCES aulas (utilizador_id, percurso_id, aula_id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- Dias em que o utilizador fez alguma coisa, para as medalhas de dias seguidos.
CREATE TABLE dias_atividade (
  utilizador_id     INT UNSIGNED NOT NULL,
  -- Dia em Portugal (Europe/Lisbon), enviado pelo site.
  dia               DATE         NOT NULL,
  PRIMARY KEY (utilizador_id, dia),
  CONSTRAINT fk_dias_utilizador FOREIGN KEY (utilizador_id)
    REFERENCES utilizadores (id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- Simuladores que o utilizador já abriu.
CREATE TABLE simuladores_usados (
  utilizador_id     INT UNSIGNED NOT NULL,
  simulador_id      VARCHAR(40)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  PRIMARY KEY (utilizador_id, simulador_id),
  CONSTRAINT fk_simuladores_utilizador FOREIGN KEY (utilizador_id)
    REFERENCES utilizadores (id) ON DELETE CASCADE
) ENGINE = InnoDB;

-- Medalhas ganhas. Não depende de `aulas`: reiniciar um percurso não tira medalhas.
CREATE TABLE medalhas (
  utilizador_id     INT UNSIGNED NOT NULL,
  medalha_id        VARCHAR(80)  CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  ganha_em          DATETIME     NOT NULL DEFAULT (UTC_TIMESTAMP()),
  PRIMARY KEY (utilizador_id, medalha_id),
  CONSTRAINT fk_medalhas_utilizador FOREIGN KEY (utilizador_id)
    REFERENCES utilizadores (id) ON DELETE CASCADE
) ENGINE = InnoDB;
