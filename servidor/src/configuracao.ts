/**
 * Configurações do servidor, lidas do ficheiro `.env` (ou das variáveis do
 * alojamento, quando o site estiver no ar). Se faltar alguma, o servidor
 * não arranca e diz qual é.
 */
function obrigatoria(nome: string): string {
  const valor = process.env[nome];
  if (valor === undefined || valor === "") {
    throw new Error(`Falta ${nome} no ficheiro .env. Corre "npm run preparar" na pasta servidor.`);
  }
  return valor;
}

function porta(nome: string, porOmissao: number): number {
  const valor = Number(process.env[nome] ?? porOmissao);
  if (!Number.isInteger(valor) || valor < 1 || valor > 65535) {
    throw new Error(`${nome} tem de ser um número de porta, entre 1 e 65535.`);
  }
  return valor;
}

export const configuracao = {
  /** Verdadeiro no alojamento (`NODE_ENV=production`), onde o site usa HTTPS. */
  noAr: process.env.NODE_ENV === "production",
  porta: porta("PORTA", 3001),
  /** Por omissão, só este computador consegue falar com o servidor. */
  endereco: process.env.ENDERECO ?? "127.0.0.1",
  baseDeDados: {
    servidor: process.env.BD_SERVIDOR ?? "127.0.0.1",
    porta: porta("BD_PORTA", 3306),
    nome: process.env.BD_NOME ?? "contacomigo",
    utilizador: obrigatoria("BD_UTILIZADOR"),
    palavraPasse: obrigatoria("BD_PALAVRA_PASSE"),
  },
};
