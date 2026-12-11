# Relatório de entrega — Fase 7 (Ferramentas / simuladores)

> **Atualização pós-entrega**: depois da primeira entrega, foram reportados (e corrigidos) dois problemas visuais reais nos simuladores — ver secção "Correções aplicadas depois da primeira entrega" no final deste documento.

## 1. Ficheiros criados/alterados (incluindo refactors)

### Criados de raiz

**Funções puras de cálculo/validação, uma por simulador (`src/utils/tools/`):**
- `src/utils/tools/types.ts` — tipos partilhados: `FieldErrors<T>` e `CalculationOutcome<TInputs, TResult>` (união discriminada `{ ok: true, result } | { ok: false, errors }`), usados por todos os módulos abaixo.
- `src/utils/tools/savingsTool.ts` — poupança (dois modos: por valor mensal ou por prazo).
- `src/utils/tools/simpleInterestTool.ts` — juro simples.
- `src/utils/tools/compoundInterestTool.ts` — juro composto, com comparação embutida com juro simples.
- `src/utils/tools/inflationTool.ts` — inflação (dois modos: poder de compra futuro ou variação de preços).
- `src/utils/tools/budgetTool.ts` — orçamento com lista de despesas dinâmica.
- `src/utils/tools/creditTool.ts` — crédito/empréstimo com taxa de esforço opcional.
- `src/utils/tools/investmentTool.ts` — investimento com comissões e inflação.

Todos seguem o mesmo padrão: recebem strings em bruto (o que o utilizador escreveu), validam, e devolvem `CalculationOutcome`. Nunca fazem cálculos "à mão" — chamam sempre as funções já existentes em `financialMath.ts`.

**Componentes de interface partilhados por todos os simuladores (`src/components/tools/`):**
- `NumberField.tsx` + `src/styles/Estilo-campos-numericos/NumberField.css` — campo numérico genérico (%, anos, meses), irmão do `EuroInput` já existente.
- `ResultSummary.tsx` + `src/styles/Estilo-resultados-ferramentas/ResultSummary.css` — bloco de resultados em destaque, `aria-live="polite"`.
- `DataTable.tsx` + `src/styles/Estilo-tabelas-ferramentas/DataTable.css` — tabela genérica com legenda e scroll horizontal próprio.
- `FormulaBox.tsx` + `src/styles/Estilo-formula-ferramentas/FormulaBox.css` — secção "Como se calcula".
- `DisclaimerNote.tsx` + `src/styles/Estilo-avisos-ferramentas/DisclaimerNote.css` — aviso "Simulação ilustrativa...", com texto extra opcional.
- `ToolLayout.tsx` + `src/styles/Estilo-paginas/ToolLayout.css` — esqueleto comum a todas as páginas de simulador (colunas formulário/resultados, fórmula, aviso, botão "Repor valores").
- `src/styles/Estilo-paginas/ToolShared.css` — CSS partilhado entre simuladores (alternador de modo, lista de despesas dinâmica, estado vazio).

**Os 7 componentes de simulador (`src/components/tools/simulators/`):**
- `SavingsSimulator.tsx`, `SimpleInterestSimulator.tsx`, `CompoundInterestSimulator.tsx`, `InflationSimulator.tsx`, `BudgetSimulator.tsx`, `CreditSimulator.tsx`, `InvestmentSimulator.tsx`.

**Ligação de tudo:**
- `src/data/toolRegistry.tsx` — mapa `toolId → componente` (`Record`, sem cadeias de `if`/`switch`).
- `src/pages/ToolPage.tsx` — página única parametrizada (`/ferramentas/:toolId`) que consulta o registo e mostra 404 para ids inválidos ou ainda por disponibilizar.
- `src/styles/Estilo-paginas/ToolPage.css`.

### Alterados (extensões aditivas — sem quebrar nada do que já existia)

- `src/types/index.ts` — `Tool` alargado com `recommendedLevel: string` e `relatedPathIds?: string[]`.
- `src/data/tools.ts` — reescrito: os 7 ids canónicos (`poupanca`, `juros-simples`, `juros-compostos`, `inflacao`, `orcamento`, `credito`, `investimento`), todos `status: "available"`, com nível recomendado e, em 3 deles, `relatedPathIds: ["adultos"]`.
- `src/components/ToolCard.tsx` — mostra badge Disponível/Em breve, nível recomendado, e liga a `/ferramentas/:id` (ou botão desativado se ainda não disponível).
- `src/styles/Estilo-cartoes-ferramentas/ToolCard.css` — novas regras para o nível e o rodapé do cartão.
- `src/pages/Tools.tsx` — retirada a nota "as ferramentas ficam disponíveis nas próximas fases".
- `src/pages/ModulePage.tsx` e `src/styles/Estilo-paginas/ModulePage.css` — secção opcional "Experimenta também" no fim dos módulos cujo percurso tem ferramentas relacionadas (por agora, só Adultos → Orçamento/Crédito/Investimento); é puramente informativa, não interfere com o cálculo de progresso nem com a conclusão do módulo.
- `src/App.tsx` — nova rota `/ferramentas/:toolId`.
- `src/utils/financialMath.ts` — `calculateCompoundInterest` ganhou um 5.º parâmetro opcional `compoundingFrequency` ("annual" por omissão, o comportamento antigo mantém-se exatamente igual); adicionadas `calculateMonthsToReachGoal`, `buildSavingsPlanSeries`, `calculateBudgetSummary` e `summarizeLoanScheduleByYear` (com os respetivos tipos).
- `src/utils/money.ts` — `parseEurosToCents` ganhou um 2.º parâmetro opcional `maxCents`; nova função `parsePositiveInteger`.
- `src/components/LineChart.tsx` — pequeno ajuste de padding lateral (de 8 para 18) para o rótulo do último ponto do eixo X deixar de ficar cortado em séries mais longas (ex.: 10 anos). Correção mínima, sem alterar a API do componente; beneficia também os gráficos já existentes nos percursos.

Nenhum ficheiro de conteúdo dos percursos (módulos, perguntas, atividades) foi tocado.

## 2. Estrutura de pastas atualizada (parte relevante)

```
src/
├── components/
│   ├── LineChart.tsx                    (alterado — padding do eixo)
│   ├── ToolCard.tsx                     (reescrito)
│   └── tools/                           (novo)
│       ├── NumberField.tsx
│       ├── ResultSummary.tsx
│       ├── DataTable.tsx
│       ├── FormulaBox.tsx
│       ├── DisclaimerNote.tsx
│       ├── ToolLayout.tsx
│       └── simulators/
│           ├── SavingsSimulator.tsx
│           ├── SimpleInterestSimulator.tsx
│           ├── CompoundInterestSimulator.tsx
│           ├── InflationSimulator.tsx
│           ├── BudgetSimulator.tsx
│           ├── CreditSimulator.tsx
│           └── InvestmentSimulator.tsx
├── data/
│   ├── tools.ts                         (reescrito)
│   └── toolRegistry.tsx                 (novo)
├── pages/
│   ├── Tools.tsx                        (alterado)
│   ├── ToolPage.tsx                     (novo)
│   └── ModulePage.tsx                   (alterado — secção opcional)
├── types/
│   └── index.ts                         (Tool alargado)
├── utils/
│   ├── financialMath.ts                 (estendido)
│   ├── money.ts                         (estendido)
│   └── tools/                           (novo)
│       ├── types.ts
│       ├── savingsTool.ts
│       ├── simpleInterestTool.ts
│       ├── compoundInterestTool.ts
│       ├── inflationTool.ts
│       ├── budgetTool.ts
│       ├── creditTool.ts
│       └── investmentTool.ts
└── styles/
    ├── Estilo-campos-numericos/NumberField.css       (novo)
    ├── Estilo-resultados-ferramentas/ResultSummary.css (novo)
    ├── Estilo-tabelas-ferramentas/DataTable.css      (novo)
    ├── Estilo-formula-ferramentas/FormulaBox.css     (novo)
    ├── Estilo-avisos-ferramentas/DisclaimerNote.css  (novo)
    ├── Estilo-cartoes-ferramentas/ToolCard.css       (alterado)
    └── Estilo-paginas/
        ├── ToolLayout.css               (novo)
        ├── ToolShared.css               (novo)
        ├── ToolPage.css                 (novo)
        └── ModulePage.css               (alterado)
```

## 3. Componentes novos vs. reutilizados

**Reutilizados tal e qual (zero duplicação):** `Layout`, `Navbar`, `Footer`, `Button`, `SectionTitle`, `ToolCard` (com pequenas extensões), `LineChart`, `DistributionBar`, `EuroInput`, `money.ts` (`formatCents`, `formatPercent`, `parseEurosToCents` estendido), e as funções de `financialMath.ts` da Fase 3–6: `calculateSimpleInterest`, `calculateCompoundInterest` (estendida), `calculateMonthlyContribution`, `calculateLoanInstallment`, `calculateEffortRate`, `calculateRealValue`, `calculatePercentChange`.

**Novos, genuinamente necessários** (nenhum equivalente existia): `NumberField` (as atividades só tinham `EuroInput`, que assume euros; os simuladores também precisam de percentagens/anos/meses sem símbolo de euro), `ResultSummary`, `DataTable`, `FormulaBox`, `DisclaimerNote`, `ToolLayout` (nenhuma atividade precisava de um esqueleto de página de duas colunas com fórmula e aviso fixos), e os 7 componentes de simulador (a lógica de cada um é distinta o suficiente das atividades dos percursos — aqui os valores são livres e sem "resposta certa").

`BarChart` (existente) não foi necessário nos 7 simuladores finais — o `LineChart` (com séries múltiplas) e a `DistributionBar` cobriram todos os casos visuais pedidos.

## 4. Resumo de implementação por simulador

**Poupança** (`/ferramentas/poupanca`). Objetivo, já poupado, e um de dois modos: "quanto poupar por mês" (dado um prazo) ou "quanto tempo demoro" (dado um valor mensal). Mostra meses/valor em falta e uma data de conclusão estimada, gráfico de evolução e tabela mês a mês. Reutiliza `calculateMonthlyContribution` e a nova `calculateMonthsToReachGoal`/`buildSavingsPlanSeries`.

**Juros simples** (`/ferramentas/juros-simples`). Capital, taxa anual, anos → juros totais, valor final, tabela ano a ano, fórmula `J = C × i × t`. Reutiliza `calculateSimpleInterest`.

**Juros compostos** (`/ferramentas/juros-compostos`). Capital, taxa, anos, entrada mensal opcional, frequência de capitalização (anual/mensal) → valor final, total investido, juros, comparação com juro simples equivalente; gráfico de duas linhas e tabela. Reutiliza `calculateCompoundInterest` (agora com frequência) e `calculateSimpleInterest`.

**Inflação** (`/ferramentas/inflacao`). Dois modos: poder de compra de um valor daqui a X anos, ou variação percentual entre um preço antigo e um novo. Gráfico da evolução do poder de compra. Reutiliza `calculateRealValue` e `calculatePercentChange`.

**Orçamento** (`/ferramentas/orcamento`). Rendimento líquido + lista dinâmica de despesas (nome, valor, tipo fixa/variável/ocasional; adicionar/remover, até 20). Mostra saldo, taxa de poupança, distribuição por tipo (`DistributionBar`) e um alerta bem visível quando o saldo é negativo. Reutiliza `calculateBudgetSummary` (nova, generaliza a mesma ideia do `budget-planner` dos percursos para uma lista livre em vez de categorias fixas).

**Crédito** (`/ferramentas/credito`). Montante, taxa, prazo (meses ou anos), rendimento opcional → prestação, total pago, juros totais, taxa de esforço; gráfico e tabela de amortização ano a ano. Reutiliza `calculateLoanInstallment` (já tratava taxa 0% corretamente) e `calculateEffortRate`.

**Investimento** (`/ferramentas/investimento`). Valor inicial, entrada mensal, retorno anual hipotético, prazo, comissão anual, inflação opcional → valor final nominal e real, total investido, ganho, impacto das comissões; gráfico com e sem comissões. Reutiliza `calculateCompoundInterest` e `calculateRealValue`. Tem o aviso reforçado (retornos hipotéticos, rendimentos passados não garantem resultados futuros, não é recomendação de investimento).

## 5. Funções de cálculo: reutilizadas vs. criadas

**Reutilizadas sem alterações:** `calculateSimpleInterest`, `calculateMonthlyContribution`, `calculateLoanInstallment`, `calculateEffortRate`, `calculateRealValue`, `calculatePercentChange`.

**Estendidas de forma retrocompatível:** `calculateCompoundInterest` (novo parâmetro opcional de frequência), `parseEurosToCents` (novo parâmetro opcional de limite máximo).

**Criadas de raiz** (porque não existia equivalente): `calculateMonthsToReachGoal`, `buildSavingsPlanSeries`, `calculateBudgetSummary`, `summarizeLoanScheduleByYear` (em `financialMath.ts`, ao lado das restantes); `parsePositiveInteger` (em `money.ts`); e os 7 ficheiros de `src/utils/tools/` que combinam as funções acima com validação de entrada e a construção do resultado final de cada simulador.

## 6. Instruções de execução

```bash
cd contacomigo
npm install
npm run dev
```

A aplicação fica disponível no endereço indicado pelo Vite (por omissão `http://localhost:5173`). Para produção:

```bash
npm run build
npm run preview
```

As 7 ferramentas ficam acessíveis a partir de `/ferramentas` (lista de cartões, todos "Disponível") ou diretamente em `/ferramentas/poupanca`, `/ferramentas/juros-simples`, `/ferramentas/juros-compostos`, `/ferramentas/inflacao`, `/ferramentas/orcamento`, `/ferramentas/credito` e `/ferramentas/investimento`. Um `toolId` inexistente mostra a página de "não encontrado" com link de volta a `/ferramentas`.

Os simuladores não escrevem nada em `localStorage`: são sempre calculados no momento a partir dos valores no formulário e não persistem nem afetam, de forma nenhuma, o progresso dos percursos.

## 7. Confirmação face à checklist da Fase 7

- ✅ As 7 ferramentas aparecem como "Disponível" em `/ferramentas`, cada uma a ligar à sua página.
- ✅ A pré-visualização da página inicial já não usa a linguagem "Em breve" para ferramentas.
- ✅ Um `toolId` inválido mostra uma mensagem clara com link de volta, sem crashar.
- ✅ Cada simulador tem: formulário com valores pré-preenchidos, resultados com valores-chave em destaque, gráfico/tabela quando relevante, secção "Como se calcula" com fórmula e exemplo, aviso "Simulação ilustrativa..." sempre visível, e botão "Repor valores".
- ✅ Cálculos corretos, incluindo o cenário fixado: 1000,00 € a 5% durante 3 anos → juro simples 150,00 €, juro composto 157,63 € (confirmado por teste automatizado).
- ✅ Taxa de 0% tratada sem erros em `juros-simples`, `juros-compostos` e `credito` (prestação = montante ÷ meses, sem NaN/Infinity).
- ✅ Entradas inválidas (vazio, negativo, valores absurdos, vírgula ou ponto decimal) mostram mensagens de erro claras, nunca um resultado quebrado.
- ✅ Vírgula e ponto são aceites como separador decimal.
- ✅ Formatação PT-PT em todos os valores (euros e percentagens), via `money.ts`.
- ✅ Gráficos responsivos, com alternativa textual (tabela oculta para leitores de ecrã) e séries distinguidas por forma/traço, não só por cor.
- ✅ Resultados anunciados a leitores de ecrã (`aria-live="polite"` em `ResultSummary`).
- ✅ Os simuladores reutilizam as funções de cálculo dos percursos (Fases 3–6) sem duplicar fórmulas.
- ✅ Avisos de simulação ilustrativa visíveis em todos, reforçados em `investimento`.
- ✅ Tema claro e escuro corretos (verificado visualmente nos 7 simuladores).
- ✅ Sem scroll horizontal nos 3 breakpoints testados (360 px, 768 px, 1280 px) — foi corrigido um problema real detetado durante os testes (colunas de grid sem `minmax(0, ...)` a transbordar em ecrãs estreitos, e a lista de despesas do Orçamento a sobrepor-se em ecrãs largos).
- ✅ Navegação por teclado e foco visível testados.
- ✅ Fases 2–6 não afetadas: navegação automatizada (Playwright) por `/`, `/percursos`, `/percursos/1-ciclo`, `/sobre`, `/conta` sem erros de consola nem exceções.
- ✅ Nada escrito em `localStorage` pelos simuladores — seguro por construção, sem depender de `localStorage` estar disponível.
- ✅ Zero erros de TypeScript (`npx tsc -b`) e zero avisos/erros de lint (`npx oxlint`) no estado final.

Extra (opcional, implementado por ser de baixo risco): os módulos do percurso Adultos que têm ferramenta relacionada mostram uma secção discreta "Experimenta também" a ligar diretamente ao simulador, sem tocar na lógica de progresso ou na estrutura dos percursos.

## 8. Correções aplicadas depois da primeira entrega

Depois de ver os simuladores em uso real (valores grandes/prazos longos), foram identificados e corrigidos dois problemas visuais concretos:

**1. Números grandes a transbordar dos blocos de resultado.** `toLocaleString("pt-PT")` usa um espaço insecável entre todos os grupos de milhares (ex.: "14 233 502,53"); isso é correto tipograficamente, mas em caixas estreitas com valores muito grandes (simulações a várias dezenas de anos) impedia qualquer quebra de linha, empurrando o texto para fora da caixa. Corrigido em `money.ts` (`formatCents`/`formatPercent`, usadas por tudo): os espaços entre milhares voltam a ser quebráveis, mantendo só um espaço insecável fixo entre o número e o símbolo (€ ou %), para o símbolo nunca ficar sozinho numa linha. Reforçado com `ResultSummary.css` a usar `clamp()` com unidades de contentor (`cqi`), para o tamanho de letra do valor se adaptar à largura real de cada caixa.

**2. Rótulos do eixo X do gráfico sobrepostos em séries longas.** Com prazos grandes (ex.: 80 anos), o `LineChart` desenhava um rótulo de texto por cada ponto, ficando ilegível. Corrigido em `LineChart.tsx`: agora mostra no máximo 6 rótulos, escolhidos a espaços iguais (sempre incluindo o primeiro e o último ponto), independentemente do número de pontos da série.

**Extra pedido:** o gráfico passou a ser interativo — ao passar o rato ou ao navegar por teclado (Tab) sobre qualquer ponto, aparece uma legenda (tooltip) com os valores exatos desse ponto em todas as séries, além de uma linha vertical de referência. Mantém-se totalmente acessível: cada ponto é uma zona focável com `aria-label` descritivo, e a tabela de dados equivalente (para leitores de ecrã) continua disponível como antes.

Ambas as correções foram verificadas com testes automatizados (valores extremos nos 7 simuladores, nos 3 breakpoints, tema claro e escuro) e por captura de ecrã, sem introduzir regressões nas Fases 2–6 (`npx tsc -b` e `npx oxlint` continuam a zero).

## 9. Correção de um erro de cálculo real (segunda ronda de feedback)

Depois da entrega anterior foi reportado um erro real (não visual) na ferramenta **Juros compostos**: ao definir uma "Entrada mensal", a linha/valor de comparação "Juro simples" não se alterava, ficando sempre a 0,00 € — mesmo com uma entrada mensal de 100 € durante 10 anos (12 000 € entrados no total).

**Causa:** `calculateSimpleInterest` (em `financialMath.ts`) nunca teve parâmetro de entrada mensal — calculava só sobre o capital inicial. A comparação "juro simples vs. juro composto" na ferramenta chamava esta função só com o capital inicial (0 € no exemplo reportado), ignorando por completo a entrada mensal, o que fazia o "juro simples" ficar sempre parado em 0,00 €, dando a entender (incorretamente) que o juro composto rendia "tudo" a mais do que o simples.

**Correção:** `calculateSimpleInterest` passou a aceitar um quarto parâmetro opcional `monthlyContributionCents` (por omissão `0`, para não alterar nenhum uso existente sem entradas mensais — juro simples "puro" na ferramenta e atividade de Juros Simples continuam exatamente iguais). Com entrada mensal, o juro simples passa a ser calculado sobre o capital que já foi entrado até ao início de cada ano (capital inicial + entradas acumuladas), sem nunca capitalizar os próprios juros — é precisamente essa não-capitalização de juros sobre juros que distingue "simples" de "composto"; a entrada mensal em si tem de ser contabilizada dos dois lados para a comparação fazer sentido. Atualizados os dois pontos que faziam esta comparação: `compoundInterestTool.ts` (ferramenta) e `CompoundInterestActivity.tsx` (atividade do percurso do Ensino Secundário, por precaução, embora nenhum cenário atual desse percurso use entrada mensal nessa atividade).

**Verificação:** re-testado o cenário exato reportado (capital 0 €, taxa 1 %, prazo 10 anos, entrada mensal 100 €, capitalização mensal) — "Juro simples" no Ano 8 passou de 0,00 € para 9 936,00 €, e "A mais do que o juro simples" passou de 12 615,00 € (o valor todo) para 75,00 € (a diferença real entre juros simples e compostos). Confirmado com Playwright: tooltip do gráfico, tabela e resumo todos consistentes; sem regressões no cenário sem entrada mensal (pinned test 1000 € a 5 % durante 3 anos = 150,00 € de juro, igual a antes); `npx tsc -b` e `npx oxlint` a zero; percursos e restantes 6 ferramentas sem alterações de comportamento (17 páginas-chave verificadas sem erros de consola nem scroll horizontal). Aproveitou-se também para rever, número a número, a lógica de cálculo de todas as 7 ferramentas (juro simples, juro composto, investimento, crédito, poupança, inflação, orçamento) contra cálculos de referência feitos à parte — sem encontrar mais nenhum erro de cálculo.

**Fase 7 fica agora fechada e estável**, com este erro corrigido. A Fase 8 (Conta e Progresso) segue em documento/entrega próprios.
