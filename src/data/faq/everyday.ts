/**
 * FAQ — Outras dúvidas: o que o site não faz e situações do dia a dia que não
 * têm aula própria. Sem valores que mudam: nesses casos, diz onde os ver.
 */
import type { FaqEntry } from "../../types";

export const everydayFaq: FaqEntry[] = [
  {
    id: "extra-01",
    category: "platform",
    question: "Como mudo a minha palavra-passe?",
    variations: ["mudar palavra passe", "trocar a password", "alterar a senha da conta"],
    keywords: [],
    answer:
      "Não dá para mudar a palavra-passe depois de criares a conta. Se precisares mesmo de outra, exporta os teus dados na página Conta, cria uma conta nova e importa-os lá.",
    link: { label: "Abrir a Conta", to: "/conta" },
  },
  {
    id: "extra-02",
    category: "platform",
    question: "Posso mudar o meu nome ou o meu percurso preferido?",
    variations: ["como mudo o nome no perfil", "trocar o percurso que escolhi", "enganei-me no nome", "mudar de ano no perfil"],
    keywords: [],
    answer:
      "Podes. Na página Conta, escreve o novo nome ou escolhe outro percurso preferido e carrega em Guardar perfil. O progresso das aulas não se perde.",
    link: { label: "Abrir a Conta", to: "/conta" },
  },
  {
    id: "extra-03",
    category: "platform",
    question: "Posso mudar o meu nome de utilizador?",
    variations: ["alterar o username", "trocar o nome com que entro"],
    keywords: [],
    answer:
      "Não. O nome de utilizador, com que entras, fica sempre o mesmo. O nome que aparece no site e no certificado, esse sim, muda-se na página Conta.",
    link: { label: "Abrir a Conta", to: "/conta" },
  },
  {
    id: "extra-04",
    category: "platform",
    question: "Posso entrar com a conta Google ou com o email?",
    variations: ["login com google", "entrar com facebook ou instagram", "iniciar sessao com email"],
    keywords: [],
    answer:
      "Não. Entras só com o nome de utilizador e a palavra-passe que escolheste. O site não pede email nem usa contas de outros sites.",
    link: { label: "Entrar", to: "/entrar" },
  },
  {
    id: "extra-05",
    category: "platform",
    question: "Os meus pais ou professores conseguem ver o meu progresso?",
    variations: ["o professor ve as minhas notas", "os pais podem acompanhar", "partilhar o progresso com o professor", "da para uma turma inteira"],
    keywords: [],
    answer:
      "Não há uma página para pais nem para professores. Para mostrares o que fizeste, abre O meu progresso ou imprime o certificado quando acabares um percurso.",
    link: { label: "Abrir O meu progresso", to: "/dashboard" },
  },
  {
    id: "extra-06",
    category: "platform",
    question: "O site funciona sem internet?",
    variations: ["posso usar offline", "da para usar sem net", "preciso de wifi para as aulas"],
    keywords: [],
    answer:
      "Precisas de ligação para abrir o site. Não há uma versão para usar sem internet.",
    link: { label: "Ver percursos", to: "/percursos" },
  },
  {
    id: "extra-07",
    category: "platform",
    question: "Posso instalar o ContaComigo como aplicação?",
    variations: ["ha uma app do contacomigo", "esta na play store", "esta na app store", "descarregar a aplicacao"],
    keywords: [],
    answer:
      "Não há aplicação para instalar. O ContaComigo abre-se no navegador, no telemóvel, no tablet ou no computador.",
    link: { label: "Ver percursos", to: "/percursos" },
  },
  {
    id: "extra-08",
    category: "platform",
    question: "Há versão do site em inglês ou noutra língua?",
    variations: ["site em ingles", "mudar o idioma", "traduzir o site", "outras linguas"],
    keywords: [],
    answer:
      "Não. O site está só em português de Portugal. Se precisares, usa a opção de traduzir do teu navegador.",
    link: { label: "Ver a página Sobre", to: "/sobre" },
  },
  {
    id: "extra-09",
    category: "platform",
    question: "Como aumento o tamanho das letras?",
    variations: ["as letras sao pequenas", "fazer zoom no site", "nao consigo ler bem"],
    keywords: [],
    answer:
      "Usa o zoom do navegador. No computador, carrega em Ctrl e na tecla +. No telemóvel, afasta dois dedos no ecrã ou muda o tamanho do texto nas definições do navegador.",
  },
  {
    id: "extra-10",
    category: "platform",
    question: "Posso guardar ou imprimir o resultado de uma simulação?",
    variations: ["guardar a simulacao", "imprimir o resultado do simulador", "exportar o orcamento do simulador"],
    keywords: [],
    answer:
      "Os simuladores não guardam os resultados nem têm botão de imprimir. Para ficares com eles, tira uma fotografia ao ecrã ou usa a opção de imprimir do navegador.",
    link: { label: "Ver simuladores", to: "/ferramentas" },
  },
  {
    id: "extra-11",
    category: "platform",
    question: "Posso comparar duas simulações ao mesmo tempo?",
    variations: ["comparar dois creditos no simulador", "ver duas simulacoes lado a lado"],
    keywords: [],
    answer:
      "Cada simulador mostra uma conta de cada vez. Para comparares, abre o mesmo simulador em dois separadores do navegador e muda os valores num deles.",
    link: { label: "Ver simuladores", to: "/ferramentas" },
  },
  {
    id: "extra-12",
    category: "platform",
    question: "Os juros dos simuladores já têm o imposto descontado?",
    variations: ["o simulador desconta o irs", "o resultado do simulador e liquido", "o simulador conta com os 28%"],
    keywords: [],
    answer:
      "Não. Os simuladores de juros e de investimento não descontam impostos. Nos juros dos depósitos, por exemplo, o banco desconta 28% de IRS, por isso ficas com menos do que o simulador mostra.",
    link: { label: "Abrir o simulador de juros simples", to: "/ferramentas/juros-simples" },
  },
  {
    id: "extra-13",
    category: "platform",
    question: "Que taxa devo pôr no simulador?",
    variations: ["que valor de juro escrevo", "qual e a taxa do meu banco para o simulador", "que inflacao meto no simulador"],
    keywords: [],
    answer:
      "Usa a taxa que vem na ficha de informação ou no contrato do banco. Se só queres perceber como funciona, deixa os valores de exemplo e muda um de cada vez.",
    link: { label: "Ver simuladores", to: "/ferramentas" },
  },
  {
    id: "extra-14",
    category: "platform",
    question: "O site avisa-me quando ganho uma medalha?",
    variations: ["aparece um aviso da medalha", "como sei que ganhei uma medalha", "em que dia ganhei a medalha"],
    keywords: [],
    answer:
      "Sim. Aparece um aviso no ecrã quando desbloqueias uma medalha. Na página Conquistas, cada medalha ganha mostra a data.",
    link: { label: "Ver conquistas", to: "/conquistas" },
  },
  {
    id: "extra-15",
    category: "platform",
    question: "Posso partilhar as minhas medalhas com os amigos?",
    variations: ["mostrar as medalhas", "publicar as conquistas nas redes sociais"],
    keywords: [],
    answer:
      "Não há botão para partilhar. Podes abrir a página Conquistas e mostrar o ecrã, ou tirar uma fotografia ao ecrã.",
    link: { label: "Ver conquistas", to: "/conquistas" },
  },
  {
    id: "extra-16",
    category: "platform",
    question: "Há medalhas por falar com o assistente?",
    variations: ["ganho medalha por fazer perguntas ao assistente"],
    keywords: [],
    answer:
      "Não. As medalhas ganham-se com as aulas, as respostas certas, os dias seguidos, os simuladores e o perfil.",
    link: { label: "Ver conquistas", to: "/conquistas" },
  },
  {
    id: "extra-17",
    category: "platform",
    question: "Quanto tempo demora uma aula?",
    variations: ["duracao das aulas", "as aulas sao longas", "quantos minutos tem cada aula"],
    keywords: [],
    answer:
      "Depende do teu ritmo, e não há relógio a contar. As aulas são curtas: podes parar a meio e continuar noutro dia onde ficaste.",
    link: { label: "Ver percursos", to: "/percursos" },
  },
  {
    id: "extra-18",
    category: "platform",
    question: "Duas pessoas podem usar o site no mesmo computador?",
    variations: ["varios utilizadores no mesmo pc", "partilho o computador com o meu irmao"],
    keywords: [],
    answer:
      "Podem, se cada uma tiver a sua conta e terminar a sessão no fim. Sem conta, o progresso fica no navegador e mistura-se.",
    link: { label: "Criar conta", to: "/criar-conta" },
  },
  {
    id: "extra-19",
    category: "platform",
    question: "Como comunico um erro ou dou uma sugestão?",
    variations: ["encontrei um erro no site", "contactar quem fez o site", "reportar um problema"],
    keywords: [],
    answer:
      "O site não tem formulário de contacto. Como é um projeto escolar de PAP, fala diretamente com quem o criou ou com a escola.",
    link: { label: "Ver a página Sobre", to: "/sobre" },
  },
  {
    id: "extra-20",
    category: "platform",
    question: "Se apagar o progresso de um percurso, perco as medalhas?",
    variations: ["apagar o progresso tira as medalhas", "recomecar o percurso e as conquistas"],
    keywords: [],
    answer:
      "Não. Ao apagares o progresso de um percurso, as aulas voltam ao início, mas as medalhas que já ganhaste ficam.",
    link: { label: "Ver conquistas", to: "/conquistas" },
  },
  {
    id: "extra-21",
    category: "lessons",
    question: "Como sei se uma nota é falsa?",
    variations: ["nota falsa o que faco", "deram-me uma nota falsa", "ver se uma nota e verdadeira"],
    keywords: [],
    answer:
      "Toca, observa e inclina: o papel é firme, vê-se uma marca de água contra a luz e o número brilhante muda de cor quando inclinas a nota. Se achares que é falsa, não a uses para pagar. Entrega-a num banco ou à polícia. Se for mesmo falsa, não recebes o dinheiro de volta.",
  },
  {
    id: "extra-22",
    category: "lessons",
    question: "O que faço se encontrar dinheiro na rua?",
    variations: ["achei uma nota no chao", "encontrei uma carteira", "posso ficar com dinheiro que achei"],
    keywords: [],
    answer:
      "Tenta devolvê-lo. Se souberes de quem é, entrega-o a essa pessoa. Se não, entrega-o na loja ou na escola onde o encontraste, ou à polícia. Se fores criança, conta a um adulto.",
  },
  {
    id: "extra-23",
    category: "lessons",
    question: "O que faço se perder dinheiro ou a carteira?",
    variations: ["perdi a carteira", "perdi dinheiro na rua", "deixei cair dinheiro"],
    keywords: [],
    answer:
      "Volta aos sítios por onde passaste e pergunta nos perdidos e achados. Se a carteira tinha cartões, pede logo ao banco para os bloquear. Se tinha documentos, avisa a polícia.",
  },
  {
    id: "extra-24",
    category: "lessons",
    question: "Perdi o cartão do banco. O que faço?",
    variations: ["roubaram-me o cartao", "como bloqueio o cartao", "cartao perdido fora do horario do banco", "fiquei sem o cartao multibanco"],
    keywords: [],
    answer:
      "Bloqueia-o logo, na aplicação do banco ou por telefone. Os números de urgência estão no site do banco e no do Banco de Portugal. Depois vê os movimentos da conta. Se foi roubado, apresenta queixa à polícia.",
  },
  {
    id: "extra-25",
    category: "lessons",
    question: "Enviei dinheiro a um burlão. Consigo recuperá-lo?",
    variations: ["transferi dinheiro para um burlao", "fui burlado no mb way", "o banco devolve o dinheiro da burla", "recuperar dinheiro de uma burla"],
    keywords: [],
    answer:
      "Nem sempre, por isso conta cada minuto. Liga já ao banco e pede para tentar parar ou devolver a transferência. Guarda as mensagens e os comprovativos e apresenta queixa à polícia. Desconfia de quem te prometer recuperar o dinheiro em troca de pagamento: costuma ser outra burla.",
  },
  {
    id: "extra-26",
    category: "lessons",
    question: "Como sei se uma loja online é de confiança?",
    variations: ["site de compras falso", "como ver se um site e seguro", "esta loja na net e verdadeira"],
    keywords: [],
    answer:
      "Procura o nome da empresa, o NIF, a morada e um contacto. Vê opiniões fora do próprio site e desconfia de preços bons demais e de quem só aceita transferência. O cadeado no endereço só diz que a ligação é protegida, não que a loja é séria.",
  },
  {
    id: "extra-27",
    category: "lessons",
    question: "O que é um cartão virtual?",
    variations: ["cartao temporario para compras online", "cartao mbnet", "cartao pre pago o que e"],
    keywords: [],
    answer:
      "É um número de cartão criado na aplicação do banco para pagar na internet, muitas vezes só para uma compra ou com um limite. Assim não mostras o número do teu cartão verdadeiro. Um cartão pré-pago é parecido: só gasta o dinheiro que lá carregaste antes.",
  },
  {
    id: "extra-28",
    category: "lessons",
    question: "O que são o PayPal e o Revolut?",
    variations: ["como funciona o paypal", "o revolut e seguro", "bancos digitais o que sao", "o que e um banco digital"],
    keywords: [],
    answer:
      "São serviços para pagar e enviar dinheiro pela internet ou pelo telemóvel. Um banco digital funciona como os outros, mas sem balcões. Antes de usares um, vê as comissões, a idade mínima e se a empresa está autorizada pelo Banco de Portugal ou por outro supervisor europeu.",
  },
  {
    id: "extra-29",
    category: "lessons",
    question: "O que são criptomoedas?",
    variations: ["o que e a bitcoin", "bitcoin como funciona", "criptoativos o que sao", "vale a pena bitcoin"],
    keywords: [],
    answer:
      "São moedas que só existem em formato digital, como a bitcoin. Não são emitidas por um banco central, e o preço pode subir ou descer muito em poucos dias: podes perder tudo. Não têm a proteção de um depósito e aparecem em muitas burlas. Desconfia de quem prometer lucro garantido.",
  },
  {
    id: "extra-30",
    category: "lessons",
    question: "O que é um ETF?",
    variations: ["etf o que significa", "fundo cotado em bolsa"],
    keywords: [],
    answer:
      "É um fundo que se compra e vende na bolsa, como uma ação. Costuma juntar muitas empresas e seguir um índice. Tem custos e o valor pode descer. Como em qualquer investimento, o ganho não é garantido.",
  },
  {
    id: "extra-31",
    category: "lessons",
    question: "Qual é a taxa de juro, a Euribor ou a inflação de hoje?",
    variations: ["que juro pagam os bancos agora", "inflacao atual em portugal", "quanto esta a euribor", "taxa dos certificados de aforro agora", "cambio do dolar hoje"],
    keywords: [],
    answer:
      "Esses valores mudam muitas vezes, e eu não tenho os de hoje. Vê a inflação no site do INE, as taxas no site do Banco de Portugal ou no preçário do teu banco, e os Certificados de Aforro no site do IGCP. Posso explicar-te o que cada uma significa.",
  },
  {
    id: "extra-32",
    category: "lessons",
    question: "Qual é o melhor banco ou o que paga mais juros?",
    variations: ["que banco paga mais", "que banco e melhor", "melhor deposito a prazo"],
    keywords: [],
    answer:
      "Não recomendo bancos. Para escolheres, compara a TANL, que é a taxa já sem imposto, o prazo, o valor mínimo e se podes levantar antes do fim. Nas contas, compara as comissões no preçário de cada banco.",
  },
  {
    id: "extra-33",
    category: "lessons",
    question: "Quanto custa em média um seguro, a luz ou uma renda?",
    variations: ["preco medio de um seguro de carro", "quanto se paga de luz por mes", "quanto custa um t0", "quanto custa um seguro de saude"],
    keywords: [],
    answer:
      "Muda muito de pessoa para pessoa e de sítio para sítio, por isso não te dou um valor certo. Pede pelo menos três propostas ou usa um simulador oficial, como o da ERSE para a luz e o gás, e compara o que está incluído.",
  },
  {
    id: "extra-34",
    category: "lessons",
    question: "Quanto devo receber de mesada ou semanada?",
    variations: ["mesada normal para a minha idade", "quanto dar de mesada ao meu filho", "como pedir aumento de mesada", "que valor de semanada"],
    keywords: [],
    answer:
      "Não há um valor certo: depende da idade, do que tens de pagar com esse dinheiro e do que a família pode dar. Para conversares em casa, faz uma lista do que gastas numa semana e mostra-a. Um valor pequeno e sempre no mesmo dia ensina mais do que um valor grande de vez em quando.",
  },
  {
    id: "extra-35",
    category: "lessons",
    question: "Como posso ganhar dinheiro sendo criança ou adolescente?",
    variations: ["ganhar dinheiro com 12 anos", "trabalhos para adolescentes", "como faco dinheiro extra", "ganhar dinheiro sendo menor", "ganhar dinheiro com youtube ou tiktok"],
    keywords: [],
    answer:
      "Com a ajuda dos teus pais, podes vender coisas que já não usas ou fazer pequenas tarefas para a família e os vizinhos. Para teres um emprego, a regra geral é ter pelo menos 16 anos e estar a estudar no secundário ou já ter acabado a escolaridade obrigatória. Desconfia de quem te prometer dinheiro fácil na internet.",
  },
  {
    id: "extra-36",
    category: "lessons",
    question: "Qual é a idade da reforma?",
    variations: ["com que idade me posso reformar", "quando me reformo", "quanto vou receber de reforma"],
    keywords: [],
    answer:
      "Em 2026, a idade normal é de 66 anos e 9 meses, e em 2027 passa para 66 anos e 11 meses. Muda quase todos os anos, porque acompanha a esperança de vida. A pensão depende dos anos de descontos e do que ganhaste. Na Segurança Social Direta vês os teus descontos e há um simulador de pensões.",
  },
  {
    id: "extra-37",
    category: "lessons",
    question: "O que acontece às dívidas quando uma pessoa morre?",
    variations: ["herdo as dividas dos meus pais", "quem paga a divida se o devedor morrer", "heranca com dividas"],
    keywords: [],
    answer:
      "As dívidas são pagas com o que a pessoa deixou. Os herdeiros respondem só até ao valor do que receberam de herança, mas podem ter de provar que ela não chega para tudo. Também podem recusar a herança, e depois já não podem voltar atrás. Se houver um seguro de vida ligado ao crédito, esse seguro pode pagar a dívida. É um caso para pedir ajuda a um advogado ou solicitador.",
  },
  {
    id: "extra-38",
    category: "lessons",
    question: "Posso renegociar o crédito ou a dívida com o banco?",
    variations: ["renegociar a prestacao", "pedir ao banco para baixar a prestacao", "nao consigo pagar o credito posso falar com o banco"],
    keywords: [],
    answer:
      "Podes pedir. Fala com o banco antes de falhares um pagamento: ele tem de analisar a tua situação e pode propor um prazo maior, uma pausa ou outra taxa. Um prazo maior baixa a prestação, mas aumenta o total de juros. Vê sempre o custo total antes de aceitares.",
  },
  {
    id: "extra-39",
    category: "lessons",
    question: "Devo pagar as dívidas ou poupar primeiro?",
    variations: ["poupar ou pagar a divida", "guardar dinheiro ou amortizar"],
    keywords: [],
    answer:
      "Compara as taxas. Uma dívida de cartão de crédito costuma custar muito mais do que aquilo que uma poupança rende, por isso acabar com ela primeiro sai mais barato. Mesmo assim, ajuda ter uma pequena reserva, para um imprevisto não te obrigar a pedir outro crédito. A decisão é tua.",
  },
  {
    id: "extra-40",
    category: "lessons",
    question: "A regra 50/30/20 usa o ordenado bruto ou o líquido?",
    variations: ["50 30 20 bruto ou liquido", "a regra conta com os descontos"],
    keywords: [],
    answer:
      "Usa o líquido, que é o que chega à tua conta depois dos descontos.",
    link: { label: "Abrir o simulador de orçamento", to: "/ferramentas/orcamento" },
  },
  {
    id: "extra-41",
    category: "lessons",
    question: "Como faço um orçamento se o meu rendimento muda todos os meses?",
    variations: ["rendimento irregular", "ganho diferente todos os meses", "orcamento com recibos verdes"],
    keywords: [],
    answer:
      "Faz o orçamento com o valor do mês mais fraco dos últimos meses. Paga primeiro as despesas fixas. Nos meses em que entra mais, guarda a diferença para os meses fracos.",
    link: { label: "Abrir o simulador de orçamento", to: "/ferramentas/orcamento" },
  },
  {
    id: "extra-42",
    category: "lessons",
    question: "Como divido as contas da casa com outras pessoas?",
    variations: ["dividir despesas com colegas de casa", "dividir a renda", "contas a meias com a namorada"],
    keywords: [],
    answer:
      "Há duas formas comuns: partes iguais, ou cada um paga conforme o que ganha. Por exemplo, se um ganha 1200 € e outro 800 €, o primeiro paga 60% e o segundo 40%. Combinem tudo no início e apontem quem pagou o quê.",
  },
  {
    id: "extra-43",
    category: "lessons",
    question: "O que é um vale ou cartão-presente?",
    variations: ["gift card o que e", "cartao oferta", "vale de compras"],
    keywords: [],
    answer:
      "É um cartão com um valor para gastar numa certa loja. Vê a data em que acaba e se podes usá-lo em várias compras. Se alguém te pedir para pagar uma dívida ou um prémio com cartões-presente, é burla.",
  },
  {
    id: "extra-44",
    category: "lessons",
    question: "Posso trocar escudos por euros?",
    variations: ["trocar moedas antigas", "ainda aceitam escudos", "notas de escudo valem alguma coisa"],
    keywords: [],
    answer:
      "Já não. O Banco de Portugal deixou de trocar moedas de escudo no fim de 2002 e as últimas notas em fevereiro de 2022. Hoje só têm valor para colecionadores.",
  },
  {
    id: "extra-45",
    category: "platform",
    question: "Posso continuar noutro aparelho o que comecei?",
    variations: ["continuar no telemovel o que fiz no computador", "passar o progresso para outro computador", "usar a mesma conta no pc e no telemovel"],
    keywords: [],
    answer:
      "Com conta, sim: entra com o mesmo nome de utilizador e o progresso aparece. Sem conta, vai à página Conta, exporta os dados para um ficheiro e importa-os no outro aparelho.",
    link: { label: "Abrir a Conta", to: "/conta" },
  },
  {
    id: "extra-46",
    category: "platform",
    question: "O site guarda o que eu faço?",
    variations: ["o meu progresso fica guardado", "onde fica guardado o progresso", "se fechar o site perco tudo"],
    keywords: [],
    answer:
      "Sim. As aulas, as respostas e as medalhas ficam guardadas no teu navegador. Se tiveres conta e a sessão iniciada, ficam também na conta. Se limpares os dados do navegador sem teres conta, perdes tudo.",
    link: { label: "Abrir a Conta", to: "/conta" },
  },
  {
    id: "extra-47",
    category: "platform",
    question: "Posso confiar nas respostas do assistente?",
    variations: ["o assistente engana-se", "as tuas respostas sao verdadeiras", "isto que dizes e verdade"],
    keywords: [],
    answer:
      "As respostas são textos escritos para o ContaComigo, não são inventadas na hora. Mas posso perceber mal a tua pergunta, e há valores e leis que mudam. Para decisões a sério, confirma sempre numa fonte oficial.",
    link: { label: "Ver a página Sobre", to: "/sobre" },
  },
  {
    id: "extra-48",
    category: "platform",
    question: "Quem programou o assistente?",
    variations: ["quem te programou", "quem te criou", "quem te fez", "como foste feito"],
    keywords: [],
    answer:
      "Fui feito para o ContaComigo, um projeto de PAP. Não uso nenhum modelo de inteligência artificial: procuro, entre os textos do site, o que melhor responde ao que escreveste.",
    link: { label: "Ver a página Sobre", to: "/sobre" },
  },
  {
    id: "extra-49",
    category: "platform",
    question: "Como ganho o certificado?",
    variations: ["como tenho o diploma", "o que preciso para o certificado", "como consigo o diploma do percurso"],
    keywords: [],
    answer:
      "Conclui todas as aulas de um percurso e escreve o teu nome na página Conta. Depois o certificado aparece na página O meu progresso, e podes imprimi-lo ou guardá-lo em PDF.",
    link: { label: "Abrir O meu progresso", to: "/dashboard" },
  },
  {
    id: "extra-50",
    category: "lessons",
    question: "Como posso ficar rico?",
    variations: ["ficar milionario", "enriquecer depressa", "segredo para ter muito dinheiro"],
    keywords: [],
    answer:
      "Não há um caminho rápido e seguro, e quem to promete costuma querer o teu dinheiro. O que ajuda ao longo dos anos é gastar menos do que se ganha, evitar dívidas caras, aprender uma profissão, poupar cedo e deixar os juros trabalhar com tempo.",
  },
  {
    id: "extra-51",
    category: "lessons",
    question: "O dinheiro traz felicidade?",
    variations: ["dinheiro e o mais importante", "ser rico e ser feliz"],
    keywords: [],
    answer:
      "O dinheiro ajuda a pagar o que é preciso e a ter menos preocupações, mas não compra tudo: a amizade, a saúde e o tempo com a família não se vendem. Por isso é bom saber usá-lo, sem viver só para ele.",
  },
  {
    id: "extra-52",
    category: "lessons",
    question: "Quanto ganha uma certa profissão?",
    variations: ["quanto ganha um medico", "quanto ganha um professor", "ordenado de um programador", "que profissao paga mais"],
    keywords: [],
    answer:
      "O ordenado muda com a profissão, a experiência, a empresa e a zona do país, por isso não te dou um número certo. Vê anúncios de emprego dessa profissão e pergunta se o valor é bruto ou líquido.",
  },
  {
    id: "extra-53",
    category: "lessons",
    question: "O que é a deflação?",
    variations: ["inflacao negativa", "quando os precos descem todos"],
    keywords: [],
    answer:
      "É o contrário da inflação: os preços, em geral, descem durante bastante tempo. Parece bom, mas pode ser mau para a economia: as pessoas adiam as compras, as empresas vendem menos e podem despedir.",
  },
  {
    id: "extra-54",
    category: "lessons",
    question: "Como negoceio o preço de uma coisa usada?",
    variations: ["regatear o preco", "pedir desconto em segunda mao", "comprar usado o que ver"],
    keywords: [],
    answer:
      "Vê primeiro por quanto se vendem coisas iguais e em que estado estão. Experimenta antes de pagar, aponta os defeitos com educação e propõe um valor com uma razão. Decide antes qual é o teu máximo e não pagues adiantado a quem não conheces.",
  },
  {
    id: "extra-55",
    category: "lessons",
    question: "O senhorio pode subir a renda?",
    variations: ["quanto pode subir a renda", "aumento da renda da casa", "atualizacao da renda"],
    keywords: [],
    answer:
      "Em regra, pode subi-la uma vez por ano, e só depois do primeiro ano de contrato. O aumento segue um coeficiente calculado pelo INE e publicado no Diário da República. O senhorio tem de avisar por escrito, com pelo menos 30 dias de antecedência. O contrato pode ter outras regras, por isso lê-o primeiro.",
  },
  {
    id: "extra-56",
    category: "lessons",
    question: "Comprei uma coisa e avariou-se. Tenho garantia?",
    variations: ["a loja tem de arranjar", "produto com defeito", "rasgou-se ao fim de um mes", "estragou-se logo depois de comprar"],
    keywords: [],
    answer:
      "Num produto novo, a garantia legal é de 3 anos. Se tiver um defeito que não foi culpa tua, a loja tem de o reparar ou trocar sem te cobrar nada. Leva a fatura. Se a loja recusar, podes usar o Livro de Reclamações.",
  },
  {
    id: "extra-57",
    category: "lessons",
    question: "Compensa mais ter carro ou usar transportes?",
    variations: ["carro ou passe", "vale a pena comprar carro", "andar de autocarro ou de carro"],
    keywords: [],
    answer:
      "Soma tudo o que o carro custa num ano: combustível, seguro, IUC, inspeção, oficina e a perda de valor. Depois compara com 12 passes. Para quem tem bons transportes perto, o passe costuma sair muito mais barato. Sem transportes, o carro pode ser mesmo preciso.",
    link: { label: "Aula: Carro ou transportes (10.º ano)", to: "/percursos/10-ano/carro-ou-transportes" },
  },
  {
    id: "extra-58",
    category: "lessons",
    question: "Fico doente e não posso trabalhar. Recebo alguma coisa?",
    variations: ["baixa medica quanto recebo", "subsidio de doenca", "estou de baixa recebo ordenado"],
    keywords: [],
    answer:
      "Quem desconta para a Segurança Social pode ter direito ao subsídio de doença, a que se chama baixa. É preciso um certificado médico e, em regra, pelo menos 6 meses de descontos. O valor é uma parte do ordenado, a começar em 55%. Quem trabalha por conta de outrem só recebe a partir do 4.º dia, e quem passa recibos verdes a partir do 11.º.",
  },
  {
    id: "extra-59",
    category: "platform",
    question: "Para que serve o simulador de crédito?",
    variations: ["o que faz o simulador de credito", "quanto pago por mes se pedir 5000 euros", "simular a prestacao de um emprestimo", "calcular quanto vou pagar por mes de credito"],
    keywords: [],
    answer:
      "Serve para saberes quanto pagas por mês num empréstimo. Escreves o montante, a taxa anual e o prazo, e vês a prestação, o total que vais pagar e quanto é só de juros.",
    link: { label: "Abrir o simulador de crédito", to: "/ferramentas/credito" },
  },
  {
    id: "extra-60",
    category: "platform",
    question: "Quanto terei se poupar o mesmo valor todos os meses?",
    variations: ["se guardar 100 euros por mes durante 10 anos", "quanto junto em 5 anos", "quanto tenho se meter 50 euros por mes"],
    keywords: [],
    answer:
      "Multiplica o valor pelo número de meses: 100 € por mês durante 10 anos são 100 × 120 = 12 000 €. Se esse dinheiro render juros, ficas com mais. Para o veres, usa o simulador de juros compostos com o reforço mensal.",
    link: { label: "Abrir o simulador de juros compostos", to: "/ferramentas/juros-compostos" },
  },
  {
    id: "extra-61",
    category: "lessons",
    question: "Como sei quanto posso gastar por mês?",
    variations: ["quanto dinheiro posso gastar", "qual e o meu limite de gastos"],
    keywords: [],
    answer:
      "Ao que recebes, tira primeiro as despesas que são sempre iguais, como a renda ou o passe, e o que queres poupar. O que sobra é o que podes gastar no resto do mês. Se o dividires por quatro, tens um limite para cada semana.",
    link: { label: "Abrir o simulador de orçamento", to: "/ferramentas/orcamento" },
  },
  {
    id: "extra-62",
    category: "lessons",
    question: "Como sei se tenho dívidas a mais?",
    variations: ["estou endividado demais", "tenho creditos a mais", "divida a mais como sei"],
    keywords: [],
    answer:
      "Soma todas as prestações do mês e divide pelo rendimento líquido: é a taxa de esforço. Acima de cerca de um terço já pesa muito. Outros sinais são pagar só o mínimo do cartão, atrasar contas ou pedir um crédito para pagar outro. Nesses casos, fala cedo com o banco.",
    link: { label: "Abrir o simulador de crédito", to: "/ferramentas/credito" },
  },
  {
    id: "extra-63",
    category: "lessons",
    question: "Quantos dias de férias tem um trabalhador?",
    variations: ["dias de ferias por ano", "quantas ferias tenho direito"],
    keywords: [],
    answer:
      "Em regra, quem trabalha com contrato tem pelo menos 22 dias úteis de férias pagas por ano. No ano em que começa são 2 dias úteis por cada mês de trabalho, até 20. Alguns contratos dão mais.",
  },
  {
    id: "extra-64",
    category: "lessons",
    question: "O que acontece se entregar o IRS fora do prazo?",
    variations: ["irs atrasado", "esqueci me de entregar o irs", "multa do irs"],
    keywords: [],
    answer:
      "Podes ter de pagar uma multa, a que se chama coima, e perder alguns benefícios: um casal, por exemplo, pode deixar de poder entregar em conjunto. Se entregares por tua iniciativa nos 30 dias a seguir ao prazo, a coima costuma ser mais baixa. Entrega no Portal das Finanças assim que deres conta.",
  },
  {
    id: "extra-65",
    category: "lessons",
    question: "Trabalho e estudo ao mesmo tempo. Tenho de fazer descontos?",
    variations: ["part time e estudante descontos", "estudante que trabalha paga segurança social", "trabalhador estudante irs", "trabalho no verão e sou estudante desconto", "trabalho nas férias da escola pago segurança social"],
    keywords: [],
    answer:
      "Em regra, sim. Com contrato, desconta-se 11% para a Segurança Social, mesmo em part-time. Há uma exceção: nos trabalhos feitos só durante as férias escolares, há um regime em que é a empresa a pagar tudo. No IRS, se ganhares pouco, a retenção pode ser zero. Confirma o teu caso na Segurança Social e nas Finanças.",
  },
  {
    id: "extra-66",
    category: "lessons",
    question: "Quanto dinheiro preciso para sair de casa dos meus pais?",
    variations: ["quanto devo ter antes de ir viver sozinho", "poupanca para sair de casa", "sair de casa dos pais quanto preciso"],
    keywords: [],
    answer:
      "Conta com a entrada e com os meses seguintes. Na entrada, costuma pagar-se a primeira renda, a caução e o que falta na casa. Depois há renda, contas, comida e transportes todos os meses. Antes de saíres, junta também uma reserva para imprevistos.",
    link: { label: "Aula: Sair de casa (10.º ano)", to: "/percursos/10-ano/sair-de-casa" },
  },
  {
    id: "extra-67",
    category: "lessons",
    question: "Como junto dinheiro para as férias?",
    variations: ["poupar para as ferias", "poupar para uma viagem", "melhor maneira de juntar para uma viagem"],
    keywords: [],
    answer:
      "Faz a conta ao total da viagem e divide pelos meses que faltam: 600 € em 10 meses são 60 € por mês. Guarda esse valor logo que recebes, num sítio à parte. Se for muito, escolhe uma viagem mais barata ou mais tarde.",
    link: { label: "Abrir o simulador de poupança", to: "/ferramentas/poupanca" },
  },
  {
    id: "extra-68",
    category: "lessons",
    question: "Quanto custa ter um filho?",
    variations: ["despesas com um bebe", "quanto se gasta com um filho"],
    keywords: [],
    answer:
      "Não há um valor certo: depende da creche, da saúde, da casa e das escolhas da família. As despesas maiores costumam ser a creche, a comida, a roupa e as fraldas. Há apoios, como o abono de família. O melhor é pôr essas despesas num orçamento antes.",
    link: { label: "Abrir o simulador de orçamento", to: "/ferramentas/orcamento" },
  },
  {
    id: "extra-69",
    category: "lessons",
    question: "O que é o PIB?",
    variations: ["produto interno bruto", "pib o que significa"],
    keywords: [],
    answer:
      "PIB quer dizer Produto Interno Bruto. É o valor de tudo o que se produz num país durante um ano, em bens e serviços. Serve para ver se a economia está a crescer e para comparar países.",
  },
  {
    id: "extra-70",
    category: "lessons",
    question: "O que é a economia circular?",
    variations: ["reutilizar e reciclar na economia", "economia circular exemplos"],
    keywords: [],
    answer:
      "É usar as coisas durante o máximo de tempo: reparar, reutilizar, partilhar e, no fim, reciclar os materiais para fazer outras. Assim há menos lixo e gasta-se menos dinheiro em coisas novas.",
  },
];
