import type { Course } from "../types";

/**
 * Dados dos cinco percursos de aprendizagem do ContaComigo.
 * Todos os percursos já têm conteúdo e estão "available" (Fase 6).
 */
export const courses: Course[] = [
  {
    id: "primeiro-ciclo",
    schoolYears: ["3.º ano", "4.º ano"],
    title: "1.º Ciclo",
    description:
      "Descobre o que é o dinheiro, aprende a reconhecer moedas e notas e dá os primeiros passos a poupar com o mealheiro.",
    level: "1.º Ciclo · 6–10 anos",
    order: 1,
    status: "available",
    goals: [
      "Perceber para que serve o dinheiro e de onde vem.",
      "Reconhecer moedas e notas de euro e contar quantias simples.",
      "Distinguir necessidades de desejos.",
      "Aprender a poupar e a gastar com responsabilidade.",
      "Criar um pequeno plano para organizar uma mesada.",
    ],
  },
  {
    id: "segundo-ciclo",
    schoolYears: ["5.º ano", "6.º ano"],
    title: "2.º Ciclo",
    description:
      "Aprende a diferença entre desejos e necessidades, faz a tua primeira semanada render e poupa para os teus objetivos.",
    level: "2.º Ciclo · 10–12 anos",
    order: 2,
    status: "available",
    goals: [
      "Perceber de onde vem o dinheiro que entra em casa.",
      "Distinguir necessidades, desejos e prioridades.",
      "Calcular o saldo entre receitas e despesas.",
      "Fazer um orçamento simples com categorias e limites.",
      "Poupar com objetivos concretos e comprar com mais cabeça.",
    ],
  },
  {
    id: "terceiro-ciclo",
    schoolYears: ["7.º ano", "8.º ano", "9.º ano"],
    title: "3.º Ciclo",
    description:
      "Cria o teu primeiro orçamento, percebe o que são juros e preços e aprende a fazer escolhas de consumo mais conscientes.",
    level: "3.º Ciclo · 12–15 anos",
    order: 3,
    status: "available",
    goals: [
      "Perceber como funcionam as contas bancárias e os cartões.",
      "Organizar um orçamento pessoal mais completo.",
      "Compreender juro simples e o efeito da inflação no poder de compra.",
      "Perceber os riscos do crédito e da dívida.",
      "Planear objetivos financeiros de curto, médio e longo prazo.",
    ],
  },
  {
    id: "ensino-secundario",
    schoolYears: ["10.º ano", "11.º ano", "12.º ano"],
    title: "Ensino Secundário",
    description:
      "Prepara-te para a vida adulta: contas bancárias, salários, impostos, crédito e as bases para investir com segurança.",
    level: "Ensino Secundário · 15–18 anos",
    order: 4,
    status: "available",
    goals: [
      "Ler um recibo de vencimento e perceber bruto vs. líquido.",
      "Organizar um orçamento mensal completo, com fundo de emergência.",
      "Perceber a diferença entre juro simples e juro composto.",
      "Avaliar propostas de crédito e o custo real de uma dívida.",
      "Perceber para que servem os impostos e como funciona o sistema financeiro.",
      "Ter uma primeira noção de risco, diversificação e investimento.",
    ],
  },
  {
    id: "adultos",
    title: "Adultos",
    description:
      "Organiza o orçamento familiar, cria um fundo de emergência, protege-te de dívidas e planeia o teu futuro financeiro.",
    level: "Adultos · 18+ anos",
    order: 5,
    status: "available",
    goals: [
      "Organizar um orçamento familiar completo e identificar fugas de dinheiro.",
      "Criar um fundo de emergência e poupar de forma regular.",
      "Avaliar crédito, dívidas e estratégias para as pagar mais depressa.",
      "Perceber os custos reais de arrendar, comprar casa e ter carro.",
      "Ler o próprio recibo de vencimento e proteger-se de burlas financeiras.",
      "Planear a reforma e perceber os conceitos base de investimento a longo prazo.",
    ],
  },
];
