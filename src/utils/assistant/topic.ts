/**
 * Duas listas simples que ajudam o assistente a perceber quem escreve: a
 * escrita de telemóvel e o calão ("pq", "guito") e as palavras que mostram que
 * a pergunta é sobre dinheiro ou sobre o site. Para ensinar mais, basta
 * acrescentar palavras.
 */
import { compareWords, writeAsSpoken } from "./similar";
import { getFullWords, normalizeText } from "./words";

/** Como se escreve depressa, e a palavra inteira. */
const SHORT_FORMS: Record<string, string> = {
  k: "que", q: "que", oq: "o que", ke: "que", kual: "qual", pq: "porque", pk: "porque", pke: "porque", porke: "porque",
  tb: "tambem", tbm: "tambem", cmg: "comigo", ctg: "contigo", qd: "quando", qdo: "quando", qt: "quanto", qto: "quanto",
  kuanto: "quanto", qts: "quantos", n: "nao", nn: "nao", ñ: "nao", pra: "para", pro: "para o", pras: "para as", pros: "para os",
  tou: "estou", tava: "estava", ta: "esta", bue: "muito", mm: "mesmo", msm: "mesmo", dps: "depois", hj: "hoje",
  vcs: "voces", vc: "voce", cm: "como", kom: "com", eur: "euros", tlm: "telemovel", pass: "palavra passe", password: "palavra passe",
  aposentar: "reformar", aposentadoria: "reforma", contracheque: "recibo de vencimento", holerite: "recibo de vencimento",
  seguridade: "segurança", cadastro: "criar conta", celular: "telemovel", zap: "mensagem", parcela: "prestacao",
  parcelas: "prestacoes", boleto: "fatura", calote: "burla", senha: "palavra passe", app: "aplicacao",
  juntar: "poupar", alugar: "arrendar", aluguel: "renda", aluguer: "renda",
  guito: "dinheiro", pilim: "dinheiro", carcanhol: "dinheiro", cacau: "dinheiro", graveto: "dinheiro", cash: "dinheiro", paus: "euros",
};

/** Troca cada abreviatura ou palavra de calão pela palavra que o site usa. */
export function expandShortForms(message: string): string {
  return message.replace(/[\p{L}]+/gu, (word) => {
    const short = word.toLowerCase();
    return Object.hasOwn(SHORT_FORMS, short) ? SHORT_FORMS[short] : word;
  });
}

/** Basta uma destas palavras para a pergunta ser do tema. */
const TOPIC_WORDS = (
  "dinheiro euro euros centimos moeda moedas nota notas banco bancos bancario conta contas cartao cartoes multibanco mbway pin iban " +
  "transferencia transferir deposito depositar levantar saldo extrato pagar pago pagamento paguei cobrar cobranca comissao comissoes " +
  "poupar poupanca poupo mealheiro semanada mesada orcamento despesa despesas gastar gastos gasto gastei receita receitas rendimento " +
  "rendimentos salario ordenado vencimento recibo juro juros taxa taxas tan taeg mtic euribor spread credito creditos emprestimo emprestar " +
  "emprestado divida dividas prestacao prestacoes fiador hipoteca amortizar amortizacao inflacao preco precos caro cara caros barato " +
  "comprar compra compras comprei compro vender venda desconto descontos promocao promocoes saldos loja supermercado troco troca fatura " +
  "faturas garantia devolver devolucao reclamacao consumidor marca anuncio anuncios publicidade imposto impostos iva irs imi imt iuc " +
  "financas fiscal fiscais nif contribuinte reforma pensao subsidio desemprego investir investimento investimentos acao acoes obrigacoes " +
  "fundo fundos etf bolsa dividendos diversificar risco lucro prejuizo capital certificados aforro ppr seguro seguros apolice franquia " +
  "premio renda arrendar senhorio inquilino caucao condominio heranca burla burlas burlado fraude phishing golpe esquema cripto bitcoin " +
  "criptomoedas criptoativos paypal revolut cambio cambial economia economizar rico riqueza pobre negocio empresa emprego trabalho trabalhar contrato desconto " +
  "financiamento insolvencia penhora credor devedor reformar reformado abono licenca necessidade desejo imprevisto imprevistos " +
  "patrao patroes carteira dolar escudos colateral heranca herdar receber recebe ganhar ganho ganha ganham custa custam custo custos " +
  "contacomigo site assistente percurso percursos aula aulas licao medalha medalhas conquista conquistas certificado progresso simulador " +
  "simuladores simulacao ferramentas calculadora app contacomigo perfil exportar importar palavra-passe login sessao navegador"
)
  .split(" ")
  .map((word) => writeAsSpoken(word.replace("-", "")));

/** O que duas palavras têm de ter em comum para serem a mesma, com erros. */
const SAME_TOPIC_WORD = 0.6;
const exactWords = new Set(TOPIC_WORDS);

/** Expressões com palavras do tema que querem dizer outra coisa. */
const OTHER_MEANINGS = /\b(conta( me)? uma (piada|historia|anedota)|trabalhos? de casa|capital d[aeo] \w+)\b/g;

/** Verdadeiro se alguma palavra é do tema, mesmo mal escrita. */
export function isAboutSite(question: string): boolean {
  return getFullWords(normalizeText(question).replace(OTHER_MEANINGS, " "))
    .map(writeAsSpoken)
    .some(
      (word) =>
        exactWords.has(word) ||
        (word.length >= 5 && TOPIC_WORDS.some((topic) => topic.length >= 5 && compareWords(word, topic) >= SAME_TOPIC_WORD)),
    );
}

/** Assuntos frequentes que não são do site e que têm palavras parecidas com as dele. */
const OTHER_SUBJECTS =
  /\b(capital d[aeo]s? (?!social|propri|alhei|garantid|investid|emprest|credito|deposito|poupanca|empresa|divida|banco|simulador|site)\w+$|benfica|sporting|fc porto|futebol|campeonato|fortnite|minecraft|que horas (sao|e)\b|quantas horas (tem|ha) (um|o) dia|que dia e hoje|(que|qual) (e )?(a data|o dia) (de )?hoje|tempo (vai fazer|faz)|vai chover|receita de|emagrecer|namorad[oa] novo?|(ter|arranjar) namorad[oa]|fazer uma bomba|planetas?|animal|animais do mundo|auto da barca|lusiadas|d afonso|rei de portugal|segunda guerra|piada|anedota|em (ingles|frances|espanhol)$|traduz\w* (?!o site)|presidente d[aeo]|habitantes|minutos tem um dia|aranha|lava um carro)\b/;

/** Verdadeiro se a pergunta é claramente sobre outra coisa. */
export function isAboutSomethingElse(question: string): boolean {
  return OTHER_SUBJECTS.test(normalizeText(question));
}
