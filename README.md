# ContaComigo — Fase 5: Percurso do Ensino Secundário

Plataforma web de **literacia financeira** desenvolvida como **Prova de
Aptidão Profissional (PAP)**.

- **Fase 1** criou a fundação: identidade, navegação, temas (claro/escuro),
  layout responsivo e páginas principais.
- **Fase 2** criou o **percurso completo do 1.º Ciclo**: 6 módulos com
  explicação, exemplos, atividades interativas, perguntas com feedback,
  resumo e progresso guardado no navegador.
- **Fase 3** criou o **percurso completo do 2.º Ciclo** (10–12 anos), com 6
  novos módulos, 5 novos tipos de atividade e conteúdo mais avançado
  (saldo, orçamento, poupança com objetivos, descontos). Incluiu também uma
  reestruturação retroativa do 1.º Ciclo.
- **Fase 4** criou o **percurso completo do 3.º Ciclo** (12–15 anos), com 6
  novos módulos, 5 novos tipos de atividade e conteúdo mais avançado
  (bancos, orçamento, juros simples, inflação, crédito e planeamento de
  objetivos financeiros).
- Entre a Fase 4 e a Fase 5, todo o **CSS do projeto foi reorganizado**
  numa árvore central `src/styles/`, com subpastas em português por
  categoria de elemento (ver secção própria abaixo).
- **Fase 5** (esta fase) cria o **percurso completo do Ensino Secundário**
  (15–18 anos), com 6 novos módulos, 6 novos tipos de atividade e conteúdo
  de finanças pessoais mais formal e próximo da vida adulta: primeiro
  rendimento e descontos, orçamento completo, juro composto, crédito e
  TAEG, impostos (IVA/IRS) e uma introdução a risco/investimento e
  diversificação. Aproveita em pleno a arquitetura das fases anteriores
  (tipos, hook de progresso, páginas genéricas, utilitários de
  cálculo/formatação, componente de gráfico). O percurso "Adultos" e a
  página "Ferramentas" continuam "Em breve".

## Tecnologias

- HTML, CSS, TypeScript e React (Vite como ferramenta de build)
- `react-router-dom` — navegação entre páginas sem recarregar (única
  biblioteca extra, estritamente necessária para o routing)

Sem frameworks CSS, sem bibliotecas de UI/animação/gráficos/drag-and-drop.
Todos os visuais são CSS ou SVG inline, incluindo o novo gráfico de linhas
(comparação juro simples vs. composto) do Módulo 3 do Secundário.

## Como correr o projeto

Pré-requisitos: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
cd contacomigo
npm install     # instalar dependências (só na primeira vez)
npm run dev     # arrancar em modo desenvolvimento
```

Depois abre o endereço indicado no terminal (normalmente
http://localhost:5173).

Outros comandos:

```bash
npm run build   # compilar TypeScript + gerar versão de produção (pasta dist/)
npm run preview # pré-visualizar a versão de produção
npm run lint    # correr o linter (oxlint)
```

Verificado nesta entrega: `npx tsc -b` (0 erros), `npx oxlint` (0 avisos,
0 erros) e `npm run build` (sucesso) sobre a totalidade do código,
incluindo os ficheiros novos da Fase 5.

## Estrutura de pastas

```text
contacomigo/
├── index.html                # HTML base + script anti-flash do tema
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar, Footer, Button, ThemeToggle,
│   │   │   SectionTitle, CourseCard, ToolCard, Layout      (Fase 1)
│   │   ├── ModuleCard, ProgressBar, LessonBlock, ExampleCard,
│   │   │   QuestionCard, ActivityCard, ModuleSummary,
│   │   │   ModuleNavigation                                 (Fase 2)
│   │   ├── DistributionBar                                  (Fase 3)
│   │   ├── BarChart                                          (Fase 4)
│   │   ├── LineChart                                         (Fase 5 — novo,
│   │   │                                                       gráfico de
│   │   │                                                       linhas SVG
│   │   │                                                       multi-série)
│   │   ├── activities/
│   │   │   ├── ClassifyActivity, CoinsActivity, PiggyBankActivity,
│   │   │   │   BudgetChoiceActivity, SplitAllowanceActivity  (Fase 2)
│   │   │   ├── PriorityOrderActivity, BalanceActivity,
│   │   │   │   BudgetPlannerActivity, SavingsGoalActivity,
│   │   │   │   CompareOffersActivity                         (Fase 3)
│   │   │   ├── MatchPairsActivity, SimpleInterestActivity,
│   │   │   │   PriceChangeActivity, InstallmentsActivity,
│   │   │   │   GoalsPlanActivity                              (Fase 4)
│   │   │   └── PayslipActivity, CompoundInterestActivity,
│   │   │       LoanSimulatorActivity, TaxCalculatorActivity,
│   │   │       RiskClassifyActivity, DiversificationActivity  (Fase 5 — novas)
│   │   └── money/
│   │       ├── CoinChip                        (Fase 2)
│   │       └── EuroInput                        (Fase 3)
│   ├── pages/
│   │   ├── Home, Courses, Tools, About, Account, NotFound (Fase 1)
│   │   └── CoursePath, ModulePage                          (Fase 2, genéricas
│   │                                                          para qualquer
│   │                                                          curso — reutilizadas
│   │                                                          sem alteração
│   │                                                          estrutural na
│   │                                                          Fase 5)
│   ├── data/
│   │   ├── courses.ts        # percursos e ferramentas; Secundário passa a
│   │   │                      # "available" nesta fase
│   │   ├── tools.ts
│   │   ├── coursePaths.ts    # lista dos percursos com conteúdo; inclui
│   │   │                      # agora `ensinoSecundario`
│   │   ├── routeSlugs.ts     # slugs de endereço: "1-ciclo", "2-ciclo",
│   │   │                      # "3-ciclo", "secundario" (novo, Fase 5)
│   │   └── percursos/
│   │       ├── 1-ciclo/                            (Fase 2)
│   │       ├── 2-ciclo/                            (Fase 3)
│   │       ├── 3-ciclo/                            (Fase 4)
│   │       └── secundario/                         (Fase 5 — novo)
│   │           ├── curso.ts                       # exporta `ensinoSecundario`
│   │           └── modulo-N-slug/
│   │               ├── modulo.html                # prosa do módulo
│   │               └── modulo.ts                   # tipos, atividades,
│   │                                                # perguntas
│   ├── types/
│   │   ├── index.ts        # Course, Tool, Theme, AvailabilityStatus
│   │   └── curriculum.ts   # Module, Lesson, Activity, Question, Progress...
│   │                        # (união discriminada de Activity, agora com
│   │                        # 21 tipos, sem `any`)
│   ├── hooks/
│   │   ├── useTheme.ts     # tema claro/escuro + localStorage (Fase 1)
│   │   └── useProgress.ts  # progresso de módulos/percurso + localStorage,
│   │                        # parametrizado por courseId (reutilizado sem
│   │                        # alteração desde a Fase 2)
│   ├── utils/
│   │   ├── money.ts          # formatação/parsing de euros e percentagens
│   │   ├── financialMath.ts  # juro simples/composto, prestações, TAEG,
│   │   │                      # inflação, IVA, IRS, cenários de carteira —
│   │   │                      # tudo em cêntimos inteiros (estendido na
│   │   │                      # Fase 5, ver secção própria)
│   │   ├── parseModuleHtml.ts # lê modulo.html e separa Introdução / Aprender
│   │   │                       # / Exemplos / Resumo / Conclusão
│   │   └── buildModule.ts     # junta config + html num `Module` completo
│   ├── styles/               # árvore central de CSS, organizada por
│   │   ├── variables.css     # categoria em português (ver secção própria)
│   │   ├── global.css
│   │   ├── Estilo-layout/
│   │   ├── Estilo-paginas/
│   │   ├── Estilo-elementos-interface/
│   │   ├── Estilo-cartoes-cursos/
│   │   ├── Estilo-cartoes-ferramentas/
│   │   ├── Estilo-cartoes-modulos/
│   │   ├── Estilo-cartoes-perguntas/
│   │   ├── Estilo-cartoes-exemplos/
│   │   ├── Estilo-bloco-licao/
│   │   ├── Estilo-atividades/     # inclui o CSS das 6 atividades novas
│   │   ├── Estilo-campos-dinheiro/
│   │   ├── Estilo-barras-progresso/
│   │   ├── Estilo-graficos/       # BarChart.css + LineChart.css (novo)
│   │   ├── Estilo-navegacao-modulo/
│   │   └── Estilo-fim-modulo/
│   ├── App.tsx               # rotas da aplicação
│   └── main.tsx               # ponto de entrada
└── README.md
```

## Páginas e rotas

| Rota                              | Página      | Descrição                                                              |
| ---------------------------------- | ----------- | ------------------------------------------------------------------------ |
| `/`                                 | Início      | Hero, como funciona, percursos, ferramentas                              |
| `/percursos`                        | Percursos   | 5 percursos (1.º, 2.º, 3.º Ciclo e Secundário "Disponível"; Adultos "Em breve") |
| `/percursos/1-ciclo`                | Percurso    | Objetivos, progresso geral e os 6 módulos do 1.º Ciclo                   |
| `/percursos/1-ciclo/:moduleId`      | Módulo      | Introdução, lição, exemplos, atividade, perguntas, resumo, conclusão     |
| `/percursos/2-ciclo`                | Percurso    | Objetivos, progresso geral e os 6 módulos do 2.º Ciclo                   |
| `/percursos/2-ciclo/:moduleId`      | Módulo      | Introdução, lição, exemplos, atividade(s), perguntas, resumo, conclusão  |
| `/percursos/3-ciclo`                | Percurso    | Objetivos, progresso geral e os 6 módulos do 3.º Ciclo                   |
| `/percursos/3-ciclo/:moduleId`      | Módulo      | Introdução, lição, exemplos, atividade(s), perguntas, resumo, conclusão  |
| `/percursos/secundario`             | Percurso    | Objetivos, progresso geral e os 6 módulos do Ensino Secundário (**novo**) |
| `/percursos/secundario/:moduleId`   | Módulo      | Introdução, lição, exemplos, atividade(s), perguntas, resumo, conclusão (**novo**) |
| `/ferramentas`                      | Ferramentas | As sete ferramentas futuras ("Em breve")                                 |
| `/sobre`                            | Sobre       | O projeto, objetivo, público e organização                               |
| `/conta`                            | Conta       | Placeholder (funcionalidade em fases futuras)                            |
| `*`                                 | 404         | Página não encontrada (ou módulo/percurso inexistente)                   |

As rotas `/percursos/:pathSlug` e `/percursos/:pathSlug/:moduleId` no
`App.tsx` continuam **genéricas**: o percurso do Ensino Secundário foi
"ligado" apenas registando-o em `coursePaths.ts`, `routeSlugs.ts` e
mudando o `status` em `courses.ts` — **sem nenhuma alteração** a `App.tsx`,
`ModulePage.tsx` ou `CoursePath.tsx` além de uma correção genérica de bug
descrita abaixo.

## Os 6 módulos do Ensino Secundário (Fase 5)

Público-alvo 15–18 anos: literacia financeira próxima da vida adulta real
(primeiro salário, orçamento, poupança a longo prazo, crédito, impostos,
risco e investimento), sempre com exemplos **totalmente fictícios** (sem
marcas, bancos, taxas oficiais ou dados reais) e nota de que o conteúdo
**não constitui aconselhamento financeiro**, visível nos módulos 3, 4, 5 e 6.

1. **Finanças pessoais e o primeiro rendimento** — salário bruto vs.
   líquido, descontos para Segurança Social e IRS, subsídios; nova
   atividade `payslip` (recibo de vencimento fictício do "Rúben", com
   valores a preencher e o recibo completo revelado no fim) + atividade
   `match-pairs` (reutilizada) para termos como "rendimento bruto",
   "líquido", "IBAN", etc.
2. **Orçamento e gestão do dinheiro** — orçamento mensal completo
   (despesas fixas, variáveis, ocasionais) e fundo de emergência;
   reutiliza a atividade `budget-planner` com um orçamento maior (1100 €,
   5 categorias) e uma pergunta sobre quantos meses de despesas cobre um
   fundo de emergência.
3. **Juros compostos e poupança a longo prazo** — juro simples vs.
   composto, capitalização, "regra dos 72", taxa nominal vs. real; nova
   atividade `compound-interest`: o utilizador arrisca a diferença entre
   juro simples e composto ao fim de vários anos, com fórmula, **tabela
   ano a ano** e **gráfico de duas linhas** (`LineChart`, novo).
4. **Crédito, dívida e decisões responsáveis** — tipos de crédito, TAN vs.
   TAEG, prestação mensal, custo total, taxa de esforço, cartão de
   crédito e pagamento mínimo; nova atividade `loan-simulator`
   (montante/taxa anual/prazo em meses → prestação mensal por
   amortização francesa, incluindo o caso de taxa 0%) + atividade
   `classify` (reutilizada) para "Decisão prudente" vs. "Decisão
   arriscada".
5. **Impostos e sistema financeiro** — para que servem IRS, IVA e
   Segurança Social, impostos diretos vs. indiretos, escalões de IRS e
   taxa marginal (fictícios e simplificados, com nota explícita de que
   não correspondem aos valores reais), papel do Estado, dos bancos e do
   Banco Central, noção de seguro; nova atividade `tax-calculator` (cálculo
   de IVA passo a passo + cálculo de IRS por escalões) + atividade
   `classify` (reutilizada) para "imposto direto" vs. "imposto indireto".
6. **Risco, investimento e planeamento financeiro** — relação
   risco/retorno, diversificação, tipos de produtos (depósitos,
   certificados de aforro, obrigações, ações, ETF, fundos) de forma
   **conceptual e sem recomendações**, horizonte temporal, inflação vs.
   investimento, perfil de risco, avisos sobre esquemas fraudulentos e
   criptoativos; duas atividades novas: `risk-classify` (classificar 5
   produtos fictícios em risco e liquidez ao mesmo tempo) e
   `diversification` (comparar uma carteira concentrada com uma
   diversificada em 3 cenários de mercado, com gráfico de barras
   reutilizado). Inclui perguntas de revisão de todo o percurso do
   Secundário e uma conclusão especial de fim de percurso.

Cada módulo tem 3–4 perguntas de escolha múltipla/verdadeiro-falso com
feedback e nova tentativa em caso de erro (o Módulo 6 tem 4, incluindo uma
de revisão geral do percurso).

## Tipos de atividade

União discriminada `Activity` em `src/types/curriculum.ts` (21 tipos, sem
`any`). Novos nesta fase, no fim da tabela:

| Tipo                 | Origem  | Descrição                                                               |
| --------------------- | ------- | -------------------------------------------------------------------------- |
| `classify`             | Fase 2  | Classificar itens em categorias (muito reutilizada)                        |
| `coins`                | Fase 2  | Formar uma quantia com moedas/notas                                        |
| `piggy-bank`           | Fase 2  | Mealheiro interativo até um objetivo                                       |
| `budget-choice`        | Fase 2  | Escolher gastos sem ultrapassar um saldo                                   |
| `split-allowance`      | Fase 2  | Dividir uma mesada por categorias                                          |
| `priority-order`       | Fase 3  | Ordenar itens por prioridade com botões subir/descer                       |
| `balance`              | Fase 3  | Classificar movimentos e calcular o saldo (receitas − despesas)            |
| `budget-planner`       | Fase 3  | Distribuir um valor total por categorias, com limites e validação          |
| `savings-goal`         | Fase 3  | Planear semanas necessárias para um objetivo de poupança                   |
| `compare-offers`       | Fase 3  | Comparar ofertas com desconto e escolher a mais barata                     |
| `match-pairs`          | Fase 4  | Associar termos a definições por clique/toque (sem arrastar)               |
| `simple-interest`      | Fase 4  | Calculadora guiada de juro simples, com tabela ano a ano                    |
| `price-change`         | Fase 4  | Comparar preços de um cesto de produtos em dois anos (inflação)             |
| `installments`         | Fase 4  | Comparar pagar a pronto vs. a prestações                                    |
| `goals-plan`           | Fase 4  | Calcular a poupança mensal para vários objetivos financeiros                |
| `payslip`              | **Fase 5** | Ler/calcular um recibo de vencimento fictício (bruto, descontos, líquido) |
| `compound-interest`    | **Fase 5** | Comparar juro simples vs. composto, com tabela e gráfico de duas linhas   |
| `loan-simulator`       | **Fase 5** | Calcular a prestação mensal de um crédito (amortização francesa)         |
| `tax-calculator`       | **Fase 5** | Calcular IVA e IRS por escalões, passo a passo                            |
| `risk-classify`        | **Fase 5** | Classificar produtos financeiros fictícios em risco e liquidez           |
| `diversification`      | **Fase 5** | Comparar carteira concentrada vs. diversificada em vários cenários       |

> Nota: `risk-classify` foi implementada como componente novo e dedicado
> (`RiskClassifyActivity`), e não como reutilização de `classify`, porque
> cada produto precisa de **duas classificações simultâneas e independentes**
> (risco **e** liquidez), algo que a atividade `classify` — pensada para uma
> única categoria por item — não suporta sem perder clareza pedagógica.

## Cálculos financeiros (`financialMath.ts`, estendido na Fase 5)

Todos os cálculos continuam em **cêntimos inteiros**, nunca em vírgula
flutuante, com a mesma regra de arredondamento das fases anteriores
(arredondamento ao cêntimo mais próximo, aplicado só no fim de cada
cálculo). Novidades desta fase, pensadas para serem reaproveitadas
diretamente pelos futuros simuladores da página "Ferramentas":

- `calculateCompoundInterest(capitalCents, ratePercent, years, monthlyContributionCents?)`
  → capital final com juro composto, com ou sem reforço mensal, e tabela
  ano a ano.
- `calculateLoanInstallment(principalCents, annualRatePercent, months)` →
  prestação mensal por amortização francesa (inclui o caso especial de
  taxa 0%, em que a prestação é simplesmente o capital dividido pelo
  número de meses), total pago e total de juros.
- `calculateVat(priceWithoutVatCents, vatRatePercent)` → valor do IVA e
  preço final.
- `calculateProgressiveTax(incomeCents, brackets)` → imposto total e taxa
  efetiva a partir de escalões progressivos (marginais), reutilizável com
  qualquer tabela de escalões.
- `calculatePortfolioScenario(...)` → resultado de uma carteira (concentrada
  ou diversificada) em diferentes cenários de mercado, a partir de
  multiplicadores por cenário.

Os campos numéricos das novas atividades reutilizam o padrão do
`EuroInput` (validação de vazio, zero, negativo, valores muito grandes,
vírgula ou ponto, com mensagem associada via `aria-describedby`); os
campos de percentagem usam o `parsePercent` já existente em `money.ts`.

## Novo componente de gráfico: `LineChart`

- SVG inline, sem bibliotecas externas, com `viewBox` responsivo.
- Suporta várias séries em simultâneo (usado com duas: juro simples e
  juro composto).
- Distinção entre séries **sem depender só da cor**: padrão de traço
  diferente por série (linha contínua vs. tracejada), forma de marcador
  diferente (círculo vs. quadrado) e legenda de texto.
- `role="img"` com `aria-label` textual completo (todos os pontos de
  dados descritos por extenso) e uma alternativa em tabela, tal como o
  `BarChart` da Fase 4.
- Respeita `prefers-reduced-motion`.

## Progresso

- Guardado em `localStorage` com o prefixo `contacomigo:progress:<percurso>`;
  `ensino-secundario` é uma chave nova e totalmente independente das
  restantes (`primeiro-ciclo`, `segundo-ciclo`, `terceiro-ciclo`) —
  confirmado que concluir módulos do Secundário não altera o progresso
  dos outros percursos, e vice-versa.
- Estado de cada módulo: **Por começar**, **Em curso** ou **Concluído**.
- "Concluir módulo" só ativa quando todas as atividades e perguntas
  estiverem certas; caso contrário mostra o que falta.
- Todos os módulos ficam sempre acessíveis, independentemente da ordem —
  a ordem numerada é apenas uma sugestão.
- Se o `localStorage` estiver indisponível, a aplicação continua a
  funcionar normalmente (testado nesta fase também para o percurso do
  Secundário).

## Correção de um pequeno bug (afeta todos os percursos, não só o Secundário)

Ao testar o fim do percurso do Secundário, notou-se que a mensagem final
de "Completaste o percurso" em `ModuleNavigation` tinha o texto do 1.º
Ciclo **fixo no código**, em vez de usar o nome do percurso atual — um
bug pré-existente das fases anteriores que não tinha efeito visível
porque o 1.º Ciclo era o único percurso completo até agora. Foi corrigido
adicionando uma prop `courseTitle` a `ModuleNavigation`, preenchida a
partir do `course.title` já disponível em `ModulePage.tsx`. Confirmado
por teste que:

- o texto do 1.º Ciclo se mantém **exatamente igual** ("Completaste o
  percurso do 1.º Ciclo!"), sem qualquer regressão;
- o 2.º Ciclo, 3.º Ciclo e Secundário passam a mostrar corretamente o seu
  próprio nome no fim do percurso.

## Reorganização do CSS (feita entre a Fase 4 e a Fase 5, aplicada a todo o projeto)

Todo o CSS do projeto deixou de estar ao lado de cada componente `.tsx` e
passou a viver numa árvore central `src/styles/`, organizada em subpastas
com nomes descritivos em português por categoria de elemento (ex.:
`Estilo-atividades`, `Estilo-graficos`, `Estilo-cartoes-perguntas`). Esta é
agora a convenção permanente do projeto — todo o CSS novo da Fase 5
(incluindo `LineChart.css` e o CSS das 6 novas atividades) já nasceu
dentro desta árvore, na subpasta correspondente.

## Acessibilidade

- HTML semântico, ordem de cabeçalhos correta (h1 → h2 → h3) em todas as
  páginas e módulos, incluindo os 6 novos do Secundário (verificado por
  teste automatizado).
- Navegação completa por teclado em todas as atividades novas
  (`payslip`, `compound-interest`, `loan-simulator`, `tax-calculator`,
  `risk-classify`, `diversification`), incluindo os botões de
  risco/liquidez do Módulo 6 — **sem drag-and-drop em lado nenhum**.
- Campos de valor com `<label>` associado, `aria-invalid` e
  `aria-describedby` para mensagens de erro.
- Tabelas com `<caption>` e cabeçalhos (`<th scope="col">`), incluindo a
  tabela ano a ano do juro composto, o resumo do empréstimo, o cálculo de
  IRS por escalões e a tabela de cenários de diversificação.
- O novo `LineChart` tem `role="img"` com `aria-label` descritivo e uma
  tabela de dados equivalente, à semelhança do `BarChart`.
- Distinção de séries no gráfico de linhas sem depender só da cor (traço,
  forma de marcador e legenda).
- Elementos puramente decorativos marcados com `aria-hidden="true"`.
- Contraste adequado nos temas claro e escuro nos 6 módulos novos.
- Suporte a `prefers-reduced-motion`.

## Responsividade

- Mobile-first; testado sem scroll horizontal a 360 px, 768 px e 1280 px
  em todas as páginas e nos 6 módulos novos do Secundário.
- Tabelas novas (recibo de vencimento, juro composto, empréstimo, IRS,
  diversificação) adaptam-se a ecrãs pequenos.
- Interações por toque/clique apenas — sem drag-and-drop, incluindo a
  classificação de risco/liquidez do Módulo 6.

## Testes realizados nesta entrega

Além de `tsc -b`, `oxlint` e `npm run build` (todos limpos), foi feita uma
verificação funcional ponta a ponta com um navegador automatizado,
cobrindo:

1. Os 6 módulos do Secundário: resposta certa/errada em cada atividade
   nova, valores exatos conferidos (ex.: recibo do Rúben, diferença de
   381,70 € entre juro simples e composto, prestação de 198,01 € no
   crédito do Hugo, IVA de 11,50 €, IRS de 2980,00 €, classificação de
   risco/liquidez dos 5 produtos, resultado dos 3 cenários de
   diversificação).
2. Fluxo completo de um módulo (atividade → perguntas → conclusão →
   navegação para o módulo seguinte) e do último módulo (mensagem de fim
   de percurso).
3. Independência de progresso entre `ensino-secundario` e os restantes
   percursos.
4. Ordem de cabeçalhos e ausência de scroll horizontal a 360/768/1280 px
   em todas as páginas do Secundário.
5. Navegação por teclado, modo escuro, `prefers-reduced-motion`,
   `localStorage` indisponível, e páginas de erro 404 para módulo/percurso
   inexistente.
6. Regressão: todos os 18 módulos do 1.º, 2.º e 3.º Ciclo continuam a
   carregar sem erros de consola, com o mesmo comportamento de antes.

## O que fica fora do âmbito (por decisão do projeto)

- Conteúdo de Adultos (continua "Em breve").
- Simuladores/ferramentas completas (página "Ferramentas" continua "Em
  breve"; as funções de cálculo em `financialMath.ts` já estão prontas
  para serem reaproveitadas quando essa fase acontecer).
- Login, backend, base de dados.
- Badges, conquistas, certificados, dashboards, pesquisa, favoritos, área
  de administração.
- XP, níveis ou moeda virtual.
- Recomendações de investimento, dados de mercado reais ou ligações
  externas.
- Alteração estrutural da identidade visual.

**Não se avança para uma eventual Fase 6 sem instrução explícita.**

## Notas para as próximas fases

- Para dar conteúdo ao percurso de Adultos: criar
  `src/data/percursos/adultos/` com o mesmo formato `modulo.html` +
  `modulo.ts`, adicioná-lo a `coursePaths.ts` e a `routeSlugs.ts`, e mudar
  o `status` do `Course` correspondente para `"available"`. Nenhuma
  alteração adicional a `App.tsx`, `ModulePage` ou `CoursePath` deverá ser
  necessária, pois já são genéricos (confirmado nesta fase ao ligar o
  Secundário).
- Para os simuladores da página "Ferramentas": as funções puras de
  `financialMath.ts` (juro composto, prestações, IVA, IRS, cenários de
  carteira) já estão prontas para reutilização direta, sem duplicação de
  lógica.
- Para um novo tipo de atividade: estender a união `Activity` em
  `src/types/curriculum.ts` com um novo membro discriminado por `type`,
  criar o componente em `src/components/activities/` com o respetivo CSS
  em `src/styles/Estilo-atividades/`, e adicionar o `case`/condição
  correspondente em `ActivityCard.tsx`.
