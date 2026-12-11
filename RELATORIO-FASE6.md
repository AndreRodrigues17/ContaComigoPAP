# Relatório de entrega — Fase 6 (Percurso Adultos)

## 1. Ficheiros criados/alterados (incluindo refactors)

### Criados de raiz

**Percurso Adultos — conteúdo (6 módulos + ficheiro de percurso):**
- `src/data/percursos/adultos/curso.ts`
- `src/data/percursos/adultos/modulo-1-orcamento-familiar/modulo.html`
- `src/data/percursos/adultos/modulo-1-orcamento-familiar/modulo.ts`
- `src/data/percursos/adultos/modulo-2-poupanca-e-fundo-de-emergencia/modulo.html`
- `src/data/percursos/adultos/modulo-2-poupanca-e-fundo-de-emergencia/modulo.ts`
- `src/data/percursos/adultos/modulo-3-credito-emprestimos-e-dividas/modulo.html`
- `src/data/percursos/adultos/modulo-3-credito-emprestimos-e-dividas/modulo.ts`
- `src/data/percursos/adultos/modulo-4-habitacao-e-grandes-decisoes/modulo.html`
- `src/data/percursos/adultos/modulo-4-habitacao-e-grandes-decisoes/modulo.ts`
- `src/data/percursos/adultos/modulo-5-impostos-rendimentos-e-protecao/modulo.html`
- `src/data/percursos/adultos/modulo-5-impostos-rendimentos-e-protecao/modulo.ts`
- `src/data/percursos/adultos/modulo-6-reforma-investimento-e-planeamento/modulo.html`
- `src/data/percursos/adultos/modulo-6-reforma-investimento-e-planeamento/modulo.ts`

**Novos componentes de atividade (só os genuinamente necessários):**
- `src/components/activities/DebtStrategyActivity.tsx` + `src/styles/Estilo-atividades/DebtStrategyActivity.css`
- `src/components/activities/RentVsBuyActivity.tsx` + `src/styles/Estilo-atividades/RentVsBuyActivity.css`
- `src/components/activities/RetirementSimActivity.tsx` + `src/styles/Estilo-atividades/RetirementSimActivity.css`
- `src/components/activities/FeesImpactActivity.tsx` + `src/styles/Estilo-atividades/FeesImpactActivity.css`

### Alterados (extensões, não reescritas de raiz — exceto onde indicado)

- `src/types/curriculum.ts` — união `Activity` alargada com 4 novos membros (`debt-strategy`, `rent-vs-buy`, `retirement-sim`, `fees-impact`), cada um com o seu `config` tipado, sem `any`; `LoanSimulatorActivityConfig` estendida com campos opcionais (`netMonthlyIncomeCents`, `downPaymentCents`, `comparisonAnnualRatePercent`); `SavingsGoalActivityConfig` estendida com `periodLabel?: "semana" | "mês"` (opcional, compatível com o que já existia).
- `src/types/index.ts` — re-exportação dos 4 novos tipos de configuração.
- `src/utils/financialMath.ts` — 4 novas funções puras, todas em cêntimos inteiros: `calculateHouseholdEffortRate` (taxa de esforço), `simulateDebtPayoff` (bola de neve/avalanche, com proteção contra prestação insuficiente e prazos longos — capado, sem loops infinitos), `calculateRentVsBuy` (totais acumulados arrendar vs. comprar), `calculateRealValue` (valor real ajustado à inflação).
- `src/components/activities/LoanSimulatorActivity.tsx` (+ `.css`) — estendido para mostrar, opcionalmente, taxa de esforço (Módulo 3) e comparação de subida de taxa de juro com entrada (Módulo 4), sempre de forma retrocompatível.
- `src/components/activities/SavingsGoalActivity.tsx` — reescrito para generalizar a cadência (semanal por omissão, mensal quando `periodLabel: "mês"`), reutilizado tal e qual no Módulo 2 dos Adultos.
- `src/components/ActivityCard.tsx` — adicionados os `import`s e os ramos de despacho para as 4 novas atividades.
- `src/data/routeSlugs.ts` — adicionada a entrada `adultos: "adultos"`.
- `src/data/coursePaths.ts` — importado e registado o percurso `adultos` (sem isto, a rota e o progresso não funcionariam, apesar do cartão já estar "disponível").
- `src/data/courses.ts` — os 5 cursos já com `status: "available"` e `goals` preenchidos (a entrada de Adultos foi verificada/mantida nesta fase).
- `src/pages/Courses.tsx` — texto de rodapé da lista de percursos atualizado para refletir que os 5 percursos já estão disponíveis (deixou de mencionar percursos "em breve").
- `src/pages/CoursePath.tsx` — pequena correção confirmada nesta fase (objetivos do percurso já renderizavam de forma genérica a partir de `course.goals`).

## 2. Estrutura de pastas atualizada (parte relevante)

```
src/
├── components/
│   ├── ActivityCard.tsx                         (alterado)
│   └── activities/
│       ├── DebtStrategyActivity.tsx             (novo)
│       ├── RentVsBuyActivity.tsx                (novo)
│       ├── RetirementSimActivity.tsx            (novo)
│       ├── FeesImpactActivity.tsx               (novo)
│       ├── LoanSimulatorActivity.tsx            (estendido)
│       └── SavingsGoalActivity.tsx              (generalizado)
├── styles/
│   └── Estilo-atividades/
│       ├── DebtStrategyActivity.css             (novo)
│       ├── RentVsBuyActivity.css                (novo)
│       ├── RetirementSimActivity.css            (novo)
│       ├── FeesImpactActivity.css               (novo)
│       └── LoanSimulatorActivity.css            (estendido)
├── data/
│   ├── coursePaths.ts                           (alterado: + adultos)
│   ├── courses.ts                               (alterado nesta fase)
│   ├── routeSlugs.ts                            (alterado: + adultos)
│   └── percursos/
│       ├── 1-ciclo/  2-ciclo/  3-ciclo/  secundario/   (inalterados)
│       └── adultos/                             (NOVO percurso completo)
│           ├── curso.ts
│           ├── modulo-1-orcamento-familiar/
│           │   ├── modulo.html
│           │   └── modulo.ts
│           ├── modulo-2-poupanca-e-fundo-de-emergencia/
│           │   ├── modulo.html
│           │   └── modulo.ts
│           ├── modulo-3-credito-emprestimos-e-dividas/
│           │   ├── modulo.html
│           │   └── modulo.ts
│           ├── modulo-4-habitacao-e-grandes-decisoes/
│           │   ├── modulo.html
│           │   └── modulo.ts
│           ├── modulo-5-impostos-rendimentos-e-protecao/
│           │   ├── modulo.html
│           │   └── modulo.ts
│           └── modulo-6-reforma-investimento-e-planeamento/
│               ├── modulo.html
│               └── modulo.ts
├── types/
│   ├── curriculum.ts                            (alterado: +4 tipos de config)
│   └── index.ts                                 (alterado: +4 re-exports)
├── utils/
│   └── financialMath.ts                         (alterado: +4 funções)
└── pages/
    ├── Courses.tsx                              (texto atualizado)
    └── CoursePath.tsx                           (confirmado genérico)
```

## 3. Componentes novos vs. reutilizados

**Novos (só criados por serem genuinamente necessários — a "moldura" da atividade era diferente o suficiente das existentes):**
1. `DebtStrategyActivity` — comparação de estratégias "bola de neve" vs. "avalanche" com várias dívidas em simultâneo (Módulo 3). Não cabia em `debt-payoff`/`loan-simulator` por envolver múltiplas dívidas e duas estratégias de alocação de orçamento em paralelo.
2. `RentVsBuyActivity` — comparação acumulada, ano a ano, entre arrendar e comprar casa (Módulo 4). Envolve dois fluxos de custo muito diferentes (renda crescente vs. entrada + prestação + custos anuais) e não é uma simples extensão de `loan-simulator`.
3. `RetirementSimActivity` — simulação de poupança para a reforma ao longo de décadas, com idade atual/idade de reforma e valor nominal vs. real (Módulo 6). Diferente de `compound-interest` por integrar validação de idades e a distinção nominal/real.
4. `FeesImpactActivity` — comparação do efeito de duas comissões de gestão diferentes sobre o mesmo capital ao longo de décadas, com gráfico de duas séries (Módulo 6).

**Reutilizados tal e qual, ou com extensão retrocompatível de `config` (sem componente novo):**
- `budget-planner` (Módulo 1 — orçamento da família Costa).
- `classify` (Módulos 1, 3 e 5 — despesas fixas/variáveis/ocasionais; decisões prudentes/arriscadas; identificação de burlas).
- `savings-goal` (Módulo 2 — fundo de emergência, generalizado para cadência mensal).
- `loan-simulator` (Módulos 3 e 4 — crédito pessoal com taxa de esforço; crédito habitação com entrada e comparação de subida de taxa).
- `tax-calculator` (Módulo 5 — IVA e IRS por escalões).
- `match-pairs` (Módulo 5 — seguros e o risco que cobrem).
- `risk-classify` (Módulo 6 — risco e liquidez de produtos financeiros fictícios).

## 4. Resumo de implementação por módulo

**Módulo 1 — Orçamento familiar.** Rendimento do agregado, despesas fixas/variáveis/ocasionais, "fugas de dinheiro". Atividades: `budget-planner` (família Costa fictícia, 2200,00 €, 5 categorias com limites) + `classify` (8 despesas). 3 perguntas de revisão.

**Módulo 2 — Poupança e fundo de emergência.** Porquê poupar, fundo de emergência (referência de 3–6 meses), poupança automática, liquidez, inflação. Atividade: `savings-goal` com cadência mensal (fundo-alvo de 6200,00 €, 4 meses de despesas de 1550,00 €/mês; a 200,00 €/mês são precisos 31 meses). 3 perguntas.

**Módulo 3 — Crédito, empréstimos e dívidas.** TAN/TAEG, taxa de esforço, consolidação, sinais de sobre-endividamento, estratégias de pagamento. Atividades: `loan-simulator` (crédito pessoal de 6000 €, TAN 9%, 48 meses, com taxa de esforço sobre 1400 €/mês) + `debt-strategy` (3 dívidas fictícias — auto, pessoal, cartão — com 320 €/mês de orçamento, bola de neve vs. avalanche) + `classify` (decisão prudente/arriscada). Disclaimer visível. 3 perguntas.

**Módulo 4 — Habitação e grandes decisões.** Arrendar vs. comprar, crédito habitação (entrada, spread, taxa fixa/variável, Euribor simplificada), IMT/selo/escritura/seguros/condomínio/IMI, subida de taxa, custo total do carro. Atividades: `loan-simulator` (casa de 180 000 €, entrada de 20%, financiado 144 000 €, 3,5% vs. 5,0%) + `rent-vs-buy` (janela de 10 anos: total arrendar 91 978,20 € vs. total comprar 141 594,40 €). Disclaimer visível. 3 perguntas.

**Módulo 5 — Impostos, rendimentos e proteção.** IRS progressivo, retenção na fonte, IVA, Segurança Social, recibo de vencimento, seguros, sinais de burla. Atividades: `tax-calculator` (IVA de 80,00 € + 23% = 98,40 €; IRS de 24 000,00 €/ano por 4 escalões fictícios = 4720,00 €, taxa efetiva ≈19,67%) + `classify` (identificar burlas) + `match-pairs` (seguros e riscos cobertos). Disclaimer visível. 3 perguntas.

**Módulo 6 — Reforma, investimento e planeamento.** Pensões/PPR, juro composto a longo prazo, nominal vs. real, diversificação, efeito das comissões, herança/testamento, sinais de burla/cripto. Atividades: `retirement-sim` (dos 30 aos 65 anos, 150,00 €/mês, retorno de 5%/ano, inflação de 2%/ano) + `fees-impact` (10 000,00 €, retorno bruto de 6%/ano, 30 anos, comissão de 0,3% vs. 2%) + `risk-classify` (5 produtos fictícios). Disclaimer + nota de "não é aconselhamento de investimento" visíveis. 4 perguntas de revisão. Conclusão especial de fim de percurso **e** de fim de todo o programa (texto de agradecimento simples, sem medalhas/certificados).

## 5. Instruções de execução

```bash
cd contacomigo
npm install
npm run dev
```

A aplicação fica disponível no endereço indicado pelo Vite (por omissão `http://localhost:5173`, ou a porta seguinte livre). Para produção:

```bash
npm run build
npm run preview
```

O percurso "Adultos" está acessível a partir de `/percursos` (cartão "Adultos", disponível) ou diretamente em `/percursos/adultos`. O progresso é guardado em `localStorage`, com um prefixo próprio deste percurso, totalmente independente dos outros 4.

## 6. Confirmação face à checklist da Fase 6

- ✅ Cartão "Adultos" com estado "Disponível" e objetivos preenchidos.
- ✅ Os 5 percursos aparecem como disponíveis; texto da página de percursos já não menciona percursos "em breve".
- ✅ Os 6 módulos de Adultos têm fluxo completo: introdução → aprender → exemplos → praticar (atividades) → perguntas → resumo → conclusão.
- ✅ Todas as atividades validam corretamente as entradas, incluindo casos-limite: taxa de 0% (funções de juro composto/empréstimo já tratavam este caso), prestação insuficiente / prazo demasiado longo em `debt-strategy` (mensagens dedicadas, sem loop infinito, capado a 600 meses), idade de reforma menor ou igual à idade atual em `retirement-sim` (mensagem de erro em vez de simulação inválida).
- ✅ Funções de cálculo (`financialMath.ts`) reutilizáveis, todas em cêntimos inteiros, com uma única regra de arredondamento.
- ✅ Formatação PT-PT (euros e percentagens) em todos os valores apresentados, via `money.ts`.
- ✅ Design responsivo e acessível: sem scroll horizontal testado em 360 px, 768 px e 1280 px; gráficos SVG com `viewBox` e tabela alternativa quando aplicável; séries do `LineChart` distinguidas por forma do marcador/traço, não só por cor.
- ✅ Disclaimers visíveis nos Módulos 3, 4, 5 e 6 (valores fictícios/ilustrativos; não é aconselhamento financeiro/fiscal/de investimento).
- ✅ Perguntas com possibilidade de repetir sem penalização.
- ✅ Bloqueio de conclusão do módulo até terminar atividades e perguntas ("Faltam terminar X atividades" / "Faltam responder corretamente a Y perguntas"), navegação para o módulo seguinte e deteção de fim de percurso.
- ✅ Progresso independente e persistido por percurso (localStorage com prefixo próprio).
- ✅ Reset de progresso (quando disparado) fica limitado ao percurso em que é acionado.
- ✅ Degradação graciosa sem `localStorage` disponível (herdada do `useProgress` genérico, inalterado).
- ✅ Tratamento de módulo/percurso inválido: página 404 confirmada em `/percursos/adultos/modulo-inexistente` e `/percursos/percurso-inexistente`.
- ✅ Tema claro e escuro corretos (verificado visualmente no percurso Adultos).
- ✅ Sem scroll horizontal nos 3 breakpoints testados.
- ✅ Navegação por teclado e semântica ARIA nas novas atividades (`role="alert"` em erros de validação, `aria-live="polite"` em feedback dinâmico, botões nativos `<button>` em vez de `div`s clicáveis, sem drag-and-drop).
- ✅ Sem regressões nos outros 4 percursos nem na Fase 1: verificado por navegação automatizada (Playwright) a `/`, `/percursos`, `/percursos/1-ciclo`, `/percursos/2-ciclo`, `/percursos/3-ciclo`, `/percursos/secundario`, `/ferramentas`, `/sobre` e `/conta`, sem erros de consola nem exceções.
- ✅ Zero erros de TypeScript (`npx tsc -b`) e zero avisos/erros de lint (`npx oxlint`) no estado final.

**Não avançar para a Fase 7.** Fica aqui, de forma estável, conforme pedido.
