-- ContaComigo: todas as medalhas do site.
--
-- Criado por `npm run medalhas`: não se altera à mão. Corre-se depois do
-- `esquema.sql`, e pode correr-se outra vez sem estragar nada: não mexe nas
-- contas nem nas medalhas que cada uma já ganhou.

USE contacomigo;

-- Catálogo: uma linha por medalha, igual para todas as contas. As medalhas que
-- cada conta ganhou estão em `medalhas`.
-- `medalhas.medalha_id` não tem chave estrangeira para aqui de propósito: se o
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
  ('percurso-terceiro-ano-primeira-aula', 'Primeira aula do 3.º ano', 'Concluíste a tua primeira aula do 3.º ano.', 'Conclui uma aula do 3.º ano.', 'Percurso', 'terceiro-ano', 'Fácil', 1, FALSE, 1),
  ('percurso-terceiro-ano-um-quarto', '4 aulas do 3.º ano', 'Concluíste 4 aulas do 3.º ano.', 'Conclui 4 aulas do 3.º ano.', 'Percurso', 'terceiro-ano', 'Fácil', 4, FALSE, 2),
  ('percurso-terceiro-ano-metade', 'Metade do 3.º ano', 'Concluíste 8 das 16 aulas do 3.º ano.', 'Conclui 8 aulas do 3.º ano.', 'Percurso', 'terceiro-ano', 'Média', 8, FALSE, 3),
  ('percurso-terceiro-ano-tres-quartos', '12 aulas do 3.º ano', 'Concluíste 12 das 16 aulas do 3.º ano.', 'Conclui 12 aulas do 3.º ano.', 'Percurso', 'terceiro-ano', 'Média', 12, FALSE, 4),
  ('percurso-concluido-terceiro-ano', 'Percurso concluído: 3.º ano', 'Concluíste todas as aulas do 3.º ano.', 'Conclui as 16 aulas do 3.º ano.', 'Percurso', 'terceiro-ano', 'Difícil', 16, FALSE, 5),
  ('percurso-terceiro-ano-a-primeira', 'À primeira: 3.º ano', 'Concluíste todas as aulas do 3.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 3.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'terceiro-ano', 'Difícil', 8, FALSE, 6),
  ('percurso-quarto-ano-primeira-aula', 'Primeira aula do 4.º ano', 'Concluíste a tua primeira aula do 4.º ano.', 'Conclui uma aula do 4.º ano.', 'Percurso', 'quarto-ano', 'Fácil', 1, FALSE, 7),
  ('percurso-quarto-ano-um-quarto', '4 aulas do 4.º ano', 'Concluíste 4 aulas do 4.º ano.', 'Conclui 4 aulas do 4.º ano.', 'Percurso', 'quarto-ano', 'Fácil', 4, FALSE, 8),
  ('percurso-quarto-ano-metade', 'Metade do 4.º ano', 'Concluíste 8 das 16 aulas do 4.º ano.', 'Conclui 8 aulas do 4.º ano.', 'Percurso', 'quarto-ano', 'Média', 8, FALSE, 9),
  ('percurso-quarto-ano-tres-quartos', '12 aulas do 4.º ano', 'Concluíste 12 das 16 aulas do 4.º ano.', 'Conclui 12 aulas do 4.º ano.', 'Percurso', 'quarto-ano', 'Média', 12, FALSE, 10),
  ('percurso-concluido-quarto-ano', 'Percurso concluído: 4.º ano', 'Concluíste todas as aulas do 4.º ano.', 'Conclui as 16 aulas do 4.º ano.', 'Percurso', 'quarto-ano', 'Difícil', 16, FALSE, 11),
  ('percurso-quarto-ano-a-primeira', 'À primeira: 4.º ano', 'Concluíste todas as aulas do 4.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 4.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'quarto-ano', 'Difícil', 8, FALSE, 12),
  ('percurso-quinto-ano-primeira-aula', 'Primeira aula do 5.º ano', 'Concluíste a tua primeira aula do 5.º ano.', 'Conclui uma aula do 5.º ano.', 'Percurso', 'quinto-ano', 'Fácil', 1, FALSE, 13),
  ('percurso-quinto-ano-um-quarto', '4 aulas do 5.º ano', 'Concluíste 4 aulas do 5.º ano.', 'Conclui 4 aulas do 5.º ano.', 'Percurso', 'quinto-ano', 'Fácil', 4, FALSE, 14),
  ('percurso-quinto-ano-metade', 'Metade do 5.º ano', 'Concluíste 8 das 16 aulas do 5.º ano.', 'Conclui 8 aulas do 5.º ano.', 'Percurso', 'quinto-ano', 'Média', 8, FALSE, 15),
  ('percurso-quinto-ano-tres-quartos', '12 aulas do 5.º ano', 'Concluíste 12 das 16 aulas do 5.º ano.', 'Conclui 12 aulas do 5.º ano.', 'Percurso', 'quinto-ano', 'Média', 12, FALSE, 16),
  ('percurso-concluido-quinto-ano', 'Percurso concluído: 5.º ano', 'Concluíste todas as aulas do 5.º ano.', 'Conclui as 16 aulas do 5.º ano.', 'Percurso', 'quinto-ano', 'Difícil', 16, FALSE, 17),
  ('percurso-quinto-ano-a-primeira', 'À primeira: 5.º ano', 'Concluíste todas as aulas do 5.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 5.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'quinto-ano', 'Difícil', 8, FALSE, 18),
  ('percurso-sexto-ano-primeira-aula', 'Primeira aula do 6.º ano', 'Concluíste a tua primeira aula do 6.º ano.', 'Conclui uma aula do 6.º ano.', 'Percurso', 'sexto-ano', 'Fácil', 1, FALSE, 19),
  ('percurso-sexto-ano-um-quarto', '4 aulas do 6.º ano', 'Concluíste 4 aulas do 6.º ano.', 'Conclui 4 aulas do 6.º ano.', 'Percurso', 'sexto-ano', 'Fácil', 4, FALSE, 20),
  ('percurso-sexto-ano-metade', 'Metade do 6.º ano', 'Concluíste 8 das 16 aulas do 6.º ano.', 'Conclui 8 aulas do 6.º ano.', 'Percurso', 'sexto-ano', 'Média', 8, FALSE, 21),
  ('percurso-sexto-ano-tres-quartos', '12 aulas do 6.º ano', 'Concluíste 12 das 16 aulas do 6.º ano.', 'Conclui 12 aulas do 6.º ano.', 'Percurso', 'sexto-ano', 'Média', 12, FALSE, 22),
  ('percurso-concluido-sexto-ano', 'Percurso concluído: 6.º ano', 'Concluíste todas as aulas do 6.º ano.', 'Conclui as 16 aulas do 6.º ano.', 'Percurso', 'sexto-ano', 'Difícil', 16, FALSE, 23),
  ('percurso-sexto-ano-a-primeira', 'À primeira: 6.º ano', 'Concluíste todas as aulas do 6.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 6.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'sexto-ano', 'Difícil', 8, FALSE, 24),
  ('percurso-setimo-ano-primeira-aula', 'Primeira aula do 7.º ano', 'Concluíste a tua primeira aula do 7.º ano.', 'Conclui uma aula do 7.º ano.', 'Percurso', 'setimo-ano', 'Fácil', 1, FALSE, 25),
  ('percurso-setimo-ano-um-quarto', '4 aulas do 7.º ano', 'Concluíste 4 aulas do 7.º ano.', 'Conclui 4 aulas do 7.º ano.', 'Percurso', 'setimo-ano', 'Fácil', 4, FALSE, 26),
  ('percurso-setimo-ano-metade', 'Metade do 7.º ano', 'Concluíste 8 das 16 aulas do 7.º ano.', 'Conclui 8 aulas do 7.º ano.', 'Percurso', 'setimo-ano', 'Média', 8, FALSE, 27),
  ('percurso-setimo-ano-tres-quartos', '12 aulas do 7.º ano', 'Concluíste 12 das 16 aulas do 7.º ano.', 'Conclui 12 aulas do 7.º ano.', 'Percurso', 'setimo-ano', 'Média', 12, FALSE, 28),
  ('percurso-concluido-setimo-ano', 'Percurso concluído: 7.º ano', 'Concluíste todas as aulas do 7.º ano.', 'Conclui as 16 aulas do 7.º ano.', 'Percurso', 'setimo-ano', 'Difícil', 16, FALSE, 29),
  ('percurso-setimo-ano-a-primeira', 'À primeira: 7.º ano', 'Concluíste todas as aulas do 7.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 7.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'setimo-ano', 'Difícil', 8, FALSE, 30),
  ('percurso-oitavo-ano-primeira-aula', 'Primeira aula do 8.º ano', 'Concluíste a tua primeira aula do 8.º ano.', 'Conclui uma aula do 8.º ano.', 'Percurso', 'oitavo-ano', 'Fácil', 1, FALSE, 31),
  ('percurso-oitavo-ano-um-quarto', '4 aulas do 8.º ano', 'Concluíste 4 aulas do 8.º ano.', 'Conclui 4 aulas do 8.º ano.', 'Percurso', 'oitavo-ano', 'Fácil', 4, FALSE, 32),
  ('percurso-oitavo-ano-metade', 'Metade do 8.º ano', 'Concluíste 8 das 16 aulas do 8.º ano.', 'Conclui 8 aulas do 8.º ano.', 'Percurso', 'oitavo-ano', 'Média', 8, FALSE, 33),
  ('percurso-oitavo-ano-tres-quartos', '12 aulas do 8.º ano', 'Concluíste 12 das 16 aulas do 8.º ano.', 'Conclui 12 aulas do 8.º ano.', 'Percurso', 'oitavo-ano', 'Média', 12, FALSE, 34),
  ('percurso-concluido-oitavo-ano', 'Percurso concluído: 8.º ano', 'Concluíste todas as aulas do 8.º ano.', 'Conclui as 16 aulas do 8.º ano.', 'Percurso', 'oitavo-ano', 'Difícil', 16, FALSE, 35),
  ('percurso-oitavo-ano-a-primeira', 'À primeira: 8.º ano', 'Concluíste todas as aulas do 8.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 8.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'oitavo-ano', 'Difícil', 8, FALSE, 36),
  ('percurso-nono-ano-primeira-aula', 'Primeira aula do 9.º ano', 'Concluíste a tua primeira aula do 9.º ano.', 'Conclui uma aula do 9.º ano.', 'Percurso', 'nono-ano', 'Fácil', 1, FALSE, 37),
  ('percurso-nono-ano-um-quarto', '4 aulas do 9.º ano', 'Concluíste 4 aulas do 9.º ano.', 'Conclui 4 aulas do 9.º ano.', 'Percurso', 'nono-ano', 'Fácil', 4, FALSE, 38),
  ('percurso-nono-ano-metade', 'Metade do 9.º ano', 'Concluíste 8 das 16 aulas do 9.º ano.', 'Conclui 8 aulas do 9.º ano.', 'Percurso', 'nono-ano', 'Média', 8, FALSE, 39),
  ('percurso-nono-ano-tres-quartos', '12 aulas do 9.º ano', 'Concluíste 12 das 16 aulas do 9.º ano.', 'Conclui 12 aulas do 9.º ano.', 'Percurso', 'nono-ano', 'Média', 12, FALSE, 40),
  ('percurso-concluido-nono-ano', 'Percurso concluído: 9.º ano', 'Concluíste todas as aulas do 9.º ano.', 'Conclui as 16 aulas do 9.º ano.', 'Percurso', 'nono-ano', 'Difícil', 16, FALSE, 41),
  ('percurso-nono-ano-a-primeira', 'À primeira: 9.º ano', 'Concluíste todas as aulas do 9.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 9.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'nono-ano', 'Difícil', 8, FALSE, 42),
  ('percurso-decimo-ano-primeira-aula', 'Primeira aula do 10.º ano', 'Concluíste a tua primeira aula do 10.º ano.', 'Conclui uma aula do 10.º ano.', 'Percurso', 'decimo-ano', 'Fácil', 1, FALSE, 43),
  ('percurso-decimo-ano-um-quarto', '4 aulas do 10.º ano', 'Concluíste 4 aulas do 10.º ano.', 'Conclui 4 aulas do 10.º ano.', 'Percurso', 'decimo-ano', 'Fácil', 4, FALSE, 44),
  ('percurso-decimo-ano-metade', 'Metade do 10.º ano', 'Concluíste 8 das 16 aulas do 10.º ano.', 'Conclui 8 aulas do 10.º ano.', 'Percurso', 'decimo-ano', 'Média', 8, FALSE, 45),
  ('percurso-decimo-ano-tres-quartos', '12 aulas do 10.º ano', 'Concluíste 12 das 16 aulas do 10.º ano.', 'Conclui 12 aulas do 10.º ano.', 'Percurso', 'decimo-ano', 'Média', 12, FALSE, 46),
  ('percurso-concluido-decimo-ano', 'Percurso concluído: 10.º ano', 'Concluíste todas as aulas do 10.º ano.', 'Conclui as 16 aulas do 10.º ano.', 'Percurso', 'decimo-ano', 'Difícil', 16, FALSE, 47),
  ('percurso-decimo-ano-a-primeira', 'À primeira: 10.º ano', 'Concluíste todas as aulas do 10.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 10.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'decimo-ano', 'Difícil', 8, FALSE, 48),
  ('percurso-decimo-primeiro-ano-primeira-aula', 'Primeira aula do 11.º ano', 'Concluíste a tua primeira aula do 11.º ano.', 'Conclui uma aula do 11.º ano.', 'Percurso', 'decimo-primeiro-ano', 'Fácil', 1, FALSE, 49),
  ('percurso-decimo-primeiro-ano-um-quarto', '4 aulas do 11.º ano', 'Concluíste 4 aulas do 11.º ano.', 'Conclui 4 aulas do 11.º ano.', 'Percurso', 'decimo-primeiro-ano', 'Fácil', 4, FALSE, 50),
  ('percurso-decimo-primeiro-ano-metade', 'Metade do 11.º ano', 'Concluíste 8 das 16 aulas do 11.º ano.', 'Conclui 8 aulas do 11.º ano.', 'Percurso', 'decimo-primeiro-ano', 'Média', 8, FALSE, 51),
  ('percurso-decimo-primeiro-ano-tres-quartos', '12 aulas do 11.º ano', 'Concluíste 12 das 16 aulas do 11.º ano.', 'Conclui 12 aulas do 11.º ano.', 'Percurso', 'decimo-primeiro-ano', 'Média', 12, FALSE, 52),
  ('percurso-concluido-decimo-primeiro-ano', 'Percurso concluído: 11.º ano', 'Concluíste todas as aulas do 11.º ano.', 'Conclui as 16 aulas do 11.º ano.', 'Percurso', 'decimo-primeiro-ano', 'Difícil', 16, FALSE, 53),
  ('percurso-decimo-primeiro-ano-a-primeira', 'À primeira: 11.º ano', 'Concluíste todas as aulas do 11.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 11.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'decimo-primeiro-ano', 'Difícil', 8, FALSE, 54),
  ('percurso-decimo-segundo-ano-primeira-aula', 'Primeira aula do 12.º ano', 'Concluíste a tua primeira aula do 12.º ano.', 'Conclui uma aula do 12.º ano.', 'Percurso', 'decimo-segundo-ano', 'Fácil', 1, FALSE, 55),
  ('percurso-decimo-segundo-ano-um-quarto', '4 aulas do 12.º ano', 'Concluíste 4 aulas do 12.º ano.', 'Conclui 4 aulas do 12.º ano.', 'Percurso', 'decimo-segundo-ano', 'Fácil', 4, FALSE, 56),
  ('percurso-decimo-segundo-ano-metade', 'Metade do 12.º ano', 'Concluíste 8 das 16 aulas do 12.º ano.', 'Conclui 8 aulas do 12.º ano.', 'Percurso', 'decimo-segundo-ano', 'Média', 8, FALSE, 57),
  ('percurso-decimo-segundo-ano-tres-quartos', '12 aulas do 12.º ano', 'Concluíste 12 das 16 aulas do 12.º ano.', 'Conclui 12 aulas do 12.º ano.', 'Percurso', 'decimo-segundo-ano', 'Média', 12, FALSE, 58),
  ('percurso-concluido-decimo-segundo-ano', 'Percurso concluído: 12.º ano', 'Concluíste todas as aulas do 12.º ano.', 'Conclui as 16 aulas do 12.º ano.', 'Percurso', 'decimo-segundo-ano', 'Difícil', 16, FALSE, 59),
  ('percurso-decimo-segundo-ano-a-primeira', 'À primeira: 12.º ano', 'Concluíste todas as aulas do 12.º ano e acertaste tudo à primeira em pelo menos 8.', 'Conclui todas as aulas do 12.º ano e acerta em tudo à primeira em pelo menos 8.', 'Percurso', 'decimo-segundo-ano', 'Difícil', 8, FALSE, 60),
  ('percurso-adultos-primeira-aula', 'Primeira aula do percurso Adultos', 'Concluíste a tua primeira aula do percurso Adultos.', 'Conclui uma aula do percurso Adultos.', 'Percurso', 'adultos', 'Fácil', 1, FALSE, 61),
  ('percurso-adultos-um-quarto', '35 aulas do percurso Adultos', 'Concluíste 35 aulas do percurso Adultos.', 'Conclui 35 aulas do percurso Adultos.', 'Percurso', 'adultos', 'Fácil', 35, FALSE, 62),
  ('percurso-adultos-metade', 'Metade do percurso Adultos', 'Concluíste 69 das 138 aulas do percurso Adultos.', 'Conclui 69 aulas do percurso Adultos.', 'Percurso', 'adultos', 'Média', 69, FALSE, 63),
  ('percurso-adultos-tres-quartos', '104 aulas do percurso Adultos', 'Concluíste 104 das 138 aulas do percurso Adultos.', 'Conclui 104 aulas do percurso Adultos.', 'Percurso', 'adultos', 'Média', 104, FALSE, 64),
  ('percurso-concluido-adultos', 'Percurso concluído: Adultos', 'Concluíste todas as aulas do percurso Adultos.', 'Conclui as 138 aulas do percurso Adultos.', 'Percurso', 'adultos', 'Difícil', 138, FALSE, 65),
  ('percurso-adultos-a-primeira', 'À primeira: Adultos', 'Concluíste todas as aulas do percurso Adultos e acertaste tudo à primeira em pelo menos 69.', 'Conclui todas as aulas do percurso Adultos e acerta em tudo à primeira em pelo menos 69.', 'Percurso', 'adultos', 'Difícil', 69, FALSE, 66),
  ('perfil-criado', 'Perfil criado', 'Criaste o teu perfil no ContaComigo.', 'Cria o teu perfil na página Conta.', 'Primeiros passos', NULL, 'Fácil', 1, FALSE, 67),
  ('percurso-preferido', 'Rumo escolhido', 'Escolheste o teu percurso.', 'Escolhe o teu percurso na página Conta.', 'Primeiros passos', NULL, 'Fácil', 1, FALSE, 68),
  ('primeiro-modulo-iniciado', 'Primeiro passo', 'Começaste a tua primeira aula.', 'Começa uma aula, em qualquer percurso.', 'Primeiros passos', NULL, 'Fácil', 1, FALSE, 69),
  ('dias-seguidos-2', '2 dias seguidos', 'Usaste o ContaComigo 2 dias seguidos.', 'Faz alguma coisa numa aula ou abre um simulador, 2 dias seguidos.', 'Dias seguidos', NULL, 'Fácil', 2, FALSE, 70),
  ('dias-seguidos-5', '5 dias seguidos', 'Usaste o ContaComigo 5 dias seguidos.', 'Faz alguma coisa numa aula ou abre um simulador, 5 dias seguidos.', 'Dias seguidos', NULL, 'Média', 5, FALSE, 71),
  ('dias-seguidos-10', '10 dias seguidos', 'Usaste o ContaComigo 10 dias seguidos.', 'Faz alguma coisa numa aula ou abre um simulador, 10 dias seguidos.', 'Dias seguidos', NULL, 'Difícil', 10, FALSE, 72),
  ('primeiro-modulo-concluido', 'Aula concluída', 'Concluíste a tua primeira aula.', 'Conclui uma aula, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Fácil', 1, FALSE, 73),
  ('cinco-modulos', '5 aulas concluídas', 'Já concluíste 5 aulas.', 'Conclui 5 aulas, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Fácil', 5, FALSE, 74),
  ('aulas-concluidas-10', '10 aulas concluídas', 'Já concluíste 10 aulas.', 'Conclui 10 aulas, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Média', 10, FALSE, 75),
  ('aulas-concluidas-16', '16 aulas concluídas', 'Já concluíste 16 aulas.', 'Conclui 16 aulas, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Média', 16, FALSE, 76),
  ('aulas-concluidas-30', '30 aulas concluídas', 'Já concluíste 30 aulas.', 'Conclui 30 aulas, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Difícil', 30, FALSE, 77),
  ('aulas-concluidas-50', '50 aulas concluídas', 'Já concluíste 50 aulas.', 'Conclui 50 aulas, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Difícil', 50, FALSE, 78),
  ('primeira-resposta-correta', 'Primeira resposta certa', 'Acertaste na tua primeira pergunta.', 'Acerta numa pergunta de qualquer aula.', 'Respostas certas', NULL, 'Fácil', 1, FALSE, 79),
  ('respostas-certas-50', '50 respostas certas', 'Já acertaste em 50 perguntas.', 'Acerta em 50 perguntas, em qualquer percurso.', 'Respostas certas', NULL, 'Média', 50, FALSE, 80),
  ('respostas-certas-150', '150 respostas certas', 'Já acertaste em 150 perguntas.', 'Acerta em 150 perguntas, em qualquer percurso.', 'Respostas certas', NULL, 'Difícil', 150, FALSE, 81),
  ('aulas-a-primeira-1', 'Tudo à primeira', 'Acertaste em todas as perguntas de uma aula à primeira.', 'Conclui uma aula sem errar nenhuma pergunta.', 'Respostas certas', NULL, 'Média', 1, FALSE, 82),
  ('aulas-a-primeira-10', '10 aulas à primeira', 'Acertaste em tudo à primeira em 10 aulas.', 'Conclui 10 aulas sem errar nenhuma pergunta.', 'Respostas certas', NULL, 'Difícil', 10, FALSE, 83),
  ('primeiro-simulador', 'Primeiro simulador', 'Abriste um simulador pela primeira vez.', 'Abre um simulador na página Ferramentas.', 'Simuladores', NULL, 'Fácil', 1, FALSE, 84),
  ('simuladores-3', '3 simuladores', 'Já abriste 3 simuladores diferentes.', 'Abre 3 simuladores diferentes.', 'Simuladores', NULL, 'Fácil', 3, FALSE, 85),
  ('todos-simuladores', 'Todos os simuladores', 'Já abriste todos os simuladores do ContaComigo.', 'Abre os 7 simuladores.', 'Simuladores', NULL, 'Média', 7, FALSE, 86),
  ('quinze-modulos', '15 aulas concluídas', 'Já concluíste 15 aulas.', 'Conclui 15 aulas, em qualquer percurso.', 'Aulas em qualquer percurso', NULL, 'Média', 15, TRUE, 87),
  ('todos-percursos', 'Todos os percursos', 'Concluíste todos os percursos do ContaComigo.', 'Conclui todos os percursos.', 'Aulas em qualquer percurso', NULL, 'Difícil', 1, TRUE, 88),
  ('explorador-percursos', 'Explorador', 'Começaste aulas em todos os percursos.', 'Começa uma aula em cada percurso.', 'Aulas em qualquer percurso', NULL, 'Difícil', 1, TRUE, 89)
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
  -- O COLLATE deixa filtrar por `ganha = 'Sim'` a partir de qualquer programa.
  IF(medalhas.medalha_id IS NULL, 'Não', 'Sim') COLLATE utf8mb4_0900_ai_ci AS ganha,
  medalhas.ganha_em
FROM utilizadores
CROSS JOIN catalogo_medalhas
LEFT JOIN medalhas
  ON medalhas.utilizador_id = utilizadores.id AND medalhas.medalha_id = catalogo_medalhas.id
WHERE NOT catalogo_medalhas.retirada OR medalhas.medalha_id IS NOT NULL;
