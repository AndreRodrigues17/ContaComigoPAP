import type { PathLevel, PlannedLesson } from "../../../types";

/**
 * Plano do percurso de Adultos: 138 aulas numa só sequência, em 5 níveis.
 * Cada nível tem blocos com um tema, e acaba com uma aula prática e um teste.
 * Os títulos e as descrições são escritos aqui uma só vez: as aulas já escritas
 * vão buscá-los a este ficheiro (ver `criarAula.ts`).
 *
 * A ordem (1 a 138) não se escreve à mão: conta-se a partir da posição.
 */

/** Título e descrição de cada aula, tal como no mapa. */
type RawLesson = [title: string, description: string];

type RawLevel = {
  number: number;
  title: string;
  description: string;
  blocks: Array<{ title: string; lessons: RawLesson[] }>;
};

/** Texto sem acentos, só com letras minúsculas, números e hífenes (ex.: "O IVA" -> "o-iva"). */
function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

const rawLevels: RawLevel[] = [
  {
    number: 1,
    title: "Inicial",
    description: "Os primeiros passos: saber quanto ganhas e gastas, usar o banco, evitar burlas e começar a poupar.",
    blocks: [
      {
        title: "Primeiros passos",
        lessons: [
          ["O teu ponto de partida", "Dinheiro que entra, que sai, que tens e que deves."],
          ["O dinheiro que entra", "Salário, pensão, apoios e rendimentos irregulares."],
          ["O dinheiro que sai", "Despesas fixas, variáveis e ocasionais."],
          ["Preciso ou quero?", "Necessidades, desejos e prioridades."],
          ["Um mês de registos", "Anotar despesas e descobrir fugas de dinheiro."],
          ["O primeiro orçamento", "Juntar rendimentos e despesas num plano."],
          ["Quando o orçamento não bate certo", "Cortar, renegociar e cancelar subscrições."],
        ],
      },
      {
        title: "Banco e pagamentos",
        lessons: [
          ["O que faz um banco", "Guardar, pagar e emprestar, e a proteção dos depósitos."],
          ["Escolher e abrir uma conta", "Tipos de conta, documentos e titulares."],
          ["Ler o extrato", "Movimentos, saldo disponível e saldo contabilístico."],
          ["Quanto te custa o banco", "Comissões, serviços mínimos e mudar de banco."],
          ["Cartões e MB WAY", "Pagar, levantar e definir limites."],
          ["Transferências e débitos diretos", "IBAN, autorizar, controlar e cancelar."],
        ],
      },
      {
        title: "Segurança",
        lessons: [
          ["Proteger as contas", "PIN, códigos, palavras-passe e dados pessoais."],
          ["Mensagens e chamadas falsas", "Reconhecer quem se faz passar pelo banco ou pelo Estado."],
          ["Burlas em compras e anúncios", "Vendas, arrendamentos e empregos falsos."],
          ["Fui burlado, e agora?", "Bloquear, contestar e apresentar queixa."],
        ],
      },
      {
        title: "Começar a poupar",
        lessons: [
          ["Poupar com um objetivo", "Quanto, para quê e até quando."],
          ["O fundo de emergência", "Quanto guardar e onde."],
          ["Poupar sem pensar nisso", "Automatizar e manter o hábito."],
        ],
      },
      {
        title: "Fim do nível",
        lessons: [
          ["Prática: organizar uma casa", "Orçamento, conta e poupança de uma família."],
          ["Teste do nível 1", "Perguntas sobre todo o nível."],
        ],
      },
    ],
  },
  {
    number: 2,
    title: "Básico",
    description: "Comprar com cabeça, perceber um contrato de trabalho e saber ler o recibo de vencimento.",
    blocks: [
      {
        title: "Compras e promoções",
        lessons: [
          ["Comparar preços a sério", "Preço por quilo, por litro e por utilização."],
          ["Como uma loja faz o preço", "Custo, margem, IVA e lucro."],
          ["Como uma loja cria promoções", "Porque faz descontos e como continua a ganhar."],
          ["Os truques das lojas", "Urgência, escassez, preço de referência e disposição."],
          ["A promoção é mesmo boa?", "Calcular o desconto e o que a lei obriga a mostrar."],
          ["Black Friday, cupões e pontos", "Cartões de cliente e descontos acumulados."],
          ["A cabeça e a carteira", "Compras por impulso e psicologia do dinheiro."],
          ["Comprar online", "Portes, sites seguros e direito a devolver."],
          ["Garantias e reclamações", "Prazos, provas e onde reclamar."],
          ["Apostas online", "Porque a casa ganha, sinais de alerta e ajuda."],
        ],
      },
      {
        title: "Contratos de trabalho",
        lessons: [
          ["Avaliar uma proposta de emprego", "Salário, horário, deslocações e benefícios."],
          ["Tipos de contrato", "Sem termo, a termo, temporário e a tempo parcial."],
          ["Ler o contrato antes de assinar", "Período experimental e cláusulas importantes."],
          ["Horário, férias e faltas", "O que a lei garante."],
          ["Trabalho extra e por turnos", "Como se conta e como se paga."],
        ],
      },
      {
        title: "Salário e recibo",
        lessons: [
          ["Do bruto ao líquido", "Porque recebes menos do que está no contrato."],
          ["Desconto para a Segurança Social", "Quanto se desconta e para que serve."],
          ["Retenção na fonte", "O IRS pago em avanço todos os meses."],
          ["Subsídios", "Férias, Natal, alimentação e duodécimos."],
          ["O recibo linha a linha", "Conferir tudo e detetar erros."],
        ],
      },
      {
        title: "Quando o trabalho acaba",
        lessons: [
          ["Sair ou ser despedido", "Formas de terminar o contrato e avisos prévios."],
          ["As contas finais", "Férias, subsídios e compensação a receber."],
          ["Subsídio de desemprego", "Quem tem direito, como pedir e deveres."],
          ["Orçamento de crise", "Viver com menos e decidir o que pagar primeiro."],
        ],
      },
      {
        title: "Fim do nível",
        lessons: [
          ["Prática: do contrato ao recibo", "Seguir um trabalhador da proposta à saída."],
          ["Teste do nível 2", "Perguntas sobre todo o nível."],
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Intermédio",
    description: "Impostos, apoios sociais, crédito e dívidas, seguros e a compra de um carro.",
    blocks: [
      {
        title: "Impostos",
        lessons: [
          ["Para que servem os impostos", "Diretos, indiretos e serviços públicos."],
          ["O IVA", "Taxas e peso nas compras."],
          ["Faturas com NIF", "e-Fatura, validar e corrigir."],
          ["O que é o IRS", "Rendimentos, agregado e quem declara."],
          ["Escalões sem medo", "Taxa marginal e taxa média."],
          ["Deduções", "Que despesas baixam o imposto."],
          ["Entregar o IRS", "IRS Automático, em conjunto ou em separado."],
          ["Reembolso, pagamento e erros", "Porque se recebe ou paga e como corrigir."],
          ["IRS Jovem", "Quem pode usar e quanto poupa."],
        ],
      },
      {
        title: "Segurança Social e apoios",
        lessons: [
          ["A carreira contributiva", "Porque cada mês de descontos conta."],
          ["Ficar doente", "Baixa, subsídio e acidentes de trabalho."],
          ["Outros apoios", "Que apoios existem, condições e onde pedir."],
        ],
      },
      {
        title: "Crédito",
        lessons: [
          ["O preço do dinheiro", "Capital, juros e prazo."],
          ["Tipos de crédito", "Pessoal, automóvel, habitação e cartões."],
          ["TAN, TAEG e MTIC", "O custo real de um crédito."],
          ["Comparar propostas", "Ler a ficha de informação e escolher."],
          ["Descoberto e cartão de crédito", "Saldo negativo, pagamento mínimo e juros."],
          ["Comprar a prestações", "\"Sem juros\" e pagar mais tarde."],
          ["Taxa de esforço", "Que prestação cabe no orçamento."],
          ["Ser fiador", "Garantias e o que se arrisca."],
          ["O mapa das tuas dívidas", "Central de Responsabilidades de Crédito."],
        ],
      },
      {
        title: "Sair das dívidas",
        lessons: [
          ["Por que dívida começar", "Bola de neve e avalanche."],
          ["Juntar créditos", "Quando consolidar ajuda e quando sai mais caro."],
          ["Não consigo pagar", "Falar cedo com o banco, PERSI e apoio gratuito."],
          ["Penhora e insolvência", "O que pode acontecer e que proteção existe."],
        ],
      },
      {
        title: "Seguros e carro",
        lessons: [
          ["Como funciona um seguro", "Prémio, franquia, coberturas e exclusões."],
          ["Escolher um carro", "Novo ou usado, verificações e garantia."],
          ["Pagar o carro", "Poupança, crédito, leasing e renting."],
          ["Seguro automóvel", "Obrigatório, danos próprios e acidentes."],
          ["O custo anual do carro", "IUC, inspeção, combustível e desvalorização."],
        ],
      },
      {
        title: "Fim do nível",
        lessons: [
          ["Prática: a compra de um carro", "Impostos, crédito, seguro e orçamento juntos."],
          ["Teste do nível 3", "Perguntas sobre todo o nível."],
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Avançado",
    description: "Arrendar ou comprar casa, o dinheiro em família e a vida noutro país.",
    blocks: [
      {
        title: "Arrendar",
        lessons: [
          ["Quanto posso pagar por uma casa", "Renda, contas e custos de entrada."],
          ["O contrato de arrendamento", "Duração, renovação e cláusulas."],
          ["Direitos de quem arrenda", "Caução, recibos, aumentos, obras e saída."],
          ["As contas da casa", "Ler faturas e mudar de fornecedor."],
        ],
      },
      {
        title: "Comprar casa",
        lessons: [
          ["Arrendar ou comprar", "Comparar as duas opções ao longo dos anos."],
          ["O dinheiro para começar", "Entrada, avaliação e outros custos."],
          ["Impostos da compra", "IMT e Imposto do Selo."],
          ["Euribor, spread e taxas", "Taxa fixa, variável e mista."],
          ["Prestação e prazo", "O que muda quando se paga em mais anos."],
          ["Comparar bancos", "Ler a FINE e os produtos associados."],
          ["Do contrato-promessa à escritura", "Sinal, documentos e registos."],
          ["Seguros da casa", "Vida, incêndio e multirriscos."],
          ["Ser proprietário", "IMI, condomínio e obras."],
          ["Baixar a prestação", "Renegociar, transferir e amortizar."],
          ["Vender a casa", "Custos, mais-valias e crédito por pagar."],
        ],
      },
      {
        title: "Família",
        lessons: [
          ["Dinheiro a dois", "Contas comuns ou separadas e divisão justa."],
          ["Casamento e união de facto", "Regimes de bens e efeitos nas dívidas."],
          ["Ter filhos", "Custos, licenças, subsídios e abono."],
          ["Ensinar os filhos a lidar com dinheiro", "Semanada, exemplo em casa e aulas para fazer juntos."],
          ["Seguro de saúde", "O que cobre, limites e períodos de carência."],
          ["Separação e divórcio", "Contas, bens e decisões urgentes."],
          ["Depois da separação", "Casa, créditos e pensão de alimentos."],
        ],
      },
      {
        title: "Estrangeiro",
        lessons: [
          ["Viagens e câmbio", "Trocar moeda, cartões e seguro de viagem."],
          ["Trabalhar noutro país", "Comparar salários com o custo de vida."],
          ["Impostos e descontos entre países", "Residência fiscal e anos de descontos."],
        ],
      },
      {
        title: "Fim do nível",
        lessons: [
          ["Prática: a casa de uma família", "Arrendar, comprar e proteger a família."],
          ["Teste do nível 4", "Perguntas sobre todo o nível."],
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Especialista",
    description: "Investir, criar um negócio, preparar a reforma e tratar de heranças.",
    blocks: [
      {
        title: "Investir",
        lessons: [
          ["Antes de investir", "Dívidas caras, fundo de emergência, inflação e juro real."],
          ["Juros compostos", "O efeito do tempo."],
          ["Depósitos e Certificados de Aforro", "Comparar opções de baixo risco."],
          ["Risco, retorno e liquidez", "Conhecer o teu perfil."],
          ["Obrigações", "Emprestar a empresas e ao Estado."],
          ["Ações", "Ser dono de uma parte e aceitar as oscilações."],
          ["Fundos e ETF", "Investir em muitas empresas ao mesmo tempo."],
          ["Diversificar", "Construir uma carteira equilibrada."],
          ["O peso das comissões", "Quanto custam ao fim de muitos anos."],
          ["Impostos sobre investimentos", "Juros, dividendos e mais-valias."],
          ["Criptomoedas", "O que são e que riscos têm."],
          ["Investimentos falsos", "Pirâmides, plataformas ilegais e como confirmar."],
        ],
      },
      {
        title: "Criar um negócio",
        lessons: [
          ["Da ideia ao plano", "Cliente, custos e teste da ideia."],
          ["Trabalhar a recibos verdes", "Abrir atividade e passar recibos."],
          ["IRS e IVA de quem é independente", "Isenção, declarações e dinheiro de parte."],
          ["Contribuições de quem é independente", "Como se calculam e o que garantem."],
          ["Definir o preço", "Custos, impostos, margem e lucro."],
          ["Que tipo de empresa criar", "Empresário individual ou sociedade."],
          ["Dinheiro para o negócio", "Capital próprio, crédito e tesouraria."],
        ],
      },
      {
        title: "Reforma",
        lessons: [
          ["A pensão pública", "Como se forma a pensão."],
          ["Quando me posso reformar", "Idade, antecipação e cortes."],
          ["PPR", "Benefícios, comissões e regras para levantar."],
          ["O teu plano de reforma", "Quanto falta e quanto poupar."],
        ],
      },
      {
        title: "Heranças",
        lessons: [
          ["Quem herda", "Herdeiros, quotas e efeito do casamento."],
          ["Testamentos", "O que se pode decidir e como se faz."],
          ["Doações em vida", "Vantagens, limites e impostos."],
          ["Custos de um funeral", "Orçamentos, apoios e decisões sem pressão."],
          ["Os primeiros passos depois de uma morte", "Documentos, prazos, contas e seguros."],
          ["Aceitar e dividir uma herança", "Dívidas, partilhas e impostos."],
        ],
      },
      {
        title: "Fim do nível",
        lessons: [
          ["Prática final: um plano de vida", "Juntar os cinco níveis num só caso."],
          ["Teste final", "Perguntas sobre o percurso todo."],
        ],
      },
    ],
  },
];

/** Transforma o plano em níveis completos, com ids e ordem calculados. */
function buildLevels(levels: RawLevel[]): PathLevel[] {
  let order = 0;
  return levels.map((level) => ({
    number: level.number,
    title: level.title,
    description: level.description,
    blocks: level.blocks.map((block) => ({
      title: block.title,
      lessons: block.lessons.map(([title, description]): PlannedLesson => {
        order += 1;
        const kind = title.startsWith("Teste") ? "test" : title.startsWith("Prática") ? "practice" : "lesson";
        const testId = level.number < levels.length ? `teste-nivel-${level.number}` : "teste-final";
        return { id: kind === "test" ? testId : slugify(title), order, title, description, kind };
      }),
    })),
  }));
}

export const plano: PathLevel[] = buildLevels(rawLevels);
