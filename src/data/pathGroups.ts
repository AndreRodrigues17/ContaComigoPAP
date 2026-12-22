import type { Course } from "../types";
import { courses } from "./courses";

const adultos = courses.find((course) => course.id === "adultos");

/**
 * Os cinco percursos tal como aparecem no menu e na página Percursos.
 * Os ciclos escolares só agrupam anos: cada ano com conteúdo é um percurso
 * próprio em `courses.ts` (com progresso, medalha e certificado), ligado
 * aqui pelo `courseId`. Os anos sem `courseId` ainda não têm aulas.
 */
export const pathGroups: Course[] = [
  {
    id: "primeiro-ciclo",
    schoolYears: [
      { label: "3.º ano", courseId: "terceiro-ano" },
      { label: "4.º ano", courseId: "quarto-ano" },
    ],
    title: "1.º Ciclo",
    description:
      "Descobre o que é o dinheiro, aprende a reconhecer moedas e notas e dá os primeiros passos a poupar com o mealheiro.",
    level: "1.º Ciclo · 3.º e 4.º ano",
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
    schoolYears: [
      { label: "5.º ano", courseId: "quinto-ano" },
      { label: "6.º ano", courseId: "sexto-ano" },
    ],
    title: "2.º Ciclo",
    description:
      "Aprende a diferença entre desejos e necessidades, aprende a gerir a semanada e poupa para os teus objetivos.",
    level: "2.º Ciclo · 5.º e 6.º ano",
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
    schoolYears: [
      { label: "7.º ano", courseId: "setimo-ano" },
      { label: "8.º ano", courseId: "oitavo-ano" },
      { label: "9.º ano", courseId: "nono-ano" },
    ],
    title: "3.º Ciclo",
    description:
      "Cria o teu primeiro orçamento, percebe o que são juros e preços e aprende a fazer escolhas de consumo mais conscientes.",
    level: "3.º Ciclo · 7.º ao 9.º ano",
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
    schoolYears: [
      { label: "10.º ano", courseId: "decimo-ano" },
      { label: "11.º ano", courseId: "decimo-primeiro-ano" },
      { label: "12.º ano", courseId: "decimo-segundo-ano" },
    ],
    title: "Ensino Secundário",
    description:
      "Prepara-te para a vida adulta: contas bancárias, salários, impostos, crédito e as bases para investir com segurança.",
    level: "Ensino Secundário · 10.º ao 12.º ano",
    order: 4,
    status: "available",
    goals: [
      "Ler um recibo de vencimento e perceber a diferença entre bruto e líquido.",
      "Organizar um orçamento mensal completo, com fundo de emergência.",
      "Perceber a diferença entre juro simples e juro composto.",
      "Avaliar propostas de crédito e o custo real de uma dívida.",
      "Perceber para que servem os impostos e como funciona o sistema financeiro.",
      "Ter uma primeira noção de risco, diversificação e investimento.",
    ],
  },
  // Nos cartões, Adultos é o 5.º grupo (a seguir aos quatro ciclos).
  ...(adultos !== undefined ? [{ ...adultos, order: 5 }] : []),
];

/** Devolve o grupo (ciclo ou Adultos) com este id, se existir. */
export function getPathGroup(id: string): Course | undefined {
  return pathGroups.find((group) => group.id === id);
}
