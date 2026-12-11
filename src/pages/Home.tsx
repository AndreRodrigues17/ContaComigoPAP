import { Link } from "react-router-dom";
import { Button } from "../components/Button";
import { SectionTitle } from "../components/SectionTitle";
import { CourseCard } from "../components/CourseCard";
import { ToolCard } from "../components/ToolCard";
import { courses } from "../data/courses";
import { pathGroups } from "../data/pathGroups";
import { tools } from "../data/tools";
import { coursePaths } from "../data/coursePaths";
import { getCourseSlug } from "../data/routeSlugs";
import { useProfile } from "../hooks/useProfile";
import { useGlobalProgress } from "../hooks/useGlobalProgress";
import "../styles/Estilo-paginas/Home.css";

const STEPS = [
  {
    number: "1",
    title: "Escolhe o teu percurso",
    description:
      "Há um percurso para cada idade: do 1.º Ciclo até aos adultos. Começa no nível certo para ti.",
  },
  {
    number: "2",
    title: "Aprende ao teu ritmo",
    description:
      "Lições curtas e claras sobre poupança, orçamento, juros e muito mais.",
  },
  {
    number: "3",
    title: "Pratica com ferramentas",
    description:
      "Usa calculadoras e simuladores para aplicar o que aprendeste à tua vida real.",
  },
  {
    number: "4",
    title: "Acompanha o progresso",
    description:
      "Vê a tua evolução e ganha confiança para decidir melhor sobre dinheiro.",
  },
];

/**
 * Homepage do ContaComigo: hero, como funciona, pré-visualização
 * de percursos e ferramentas, e chamada final à ação.
 */
export function Home() {
  const previewCourses = [...pathGroups]
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);
  const previewTools = tools.slice(0, 4);

  const { profile } = useProfile();
  const globalProgress = useGlobalProgress(profile?.preferredPathId ?? null);
  const target = globalProgress.continueTarget;
  const targetCourse = target !== null ? courses.find((course) => course.id === target.pathId) : undefined;
  const targetCoursePath = target !== null ? coursePaths.find((path) => path.courseId === target.pathId) : undefined;
  const targetModule = target !== null ? targetCoursePath?.modules.find((moduleItem) => moduleItem.id === target.moduleId) : undefined;
  const continueHref =
    target !== null && targetCourse !== undefined && targetModule !== undefined
      ? `/percursos/${getCourseSlug(target.pathId) ?? target.pathId}/${target.moduleId}`
      : null;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__badge">Literacia financeira para todos</p>
            <h1 className="hero__title" id="hero-title">
              Aprende a gerir o teu dinheiro,{" "}
              <span className="hero__highlight">conta comigo.</span>
            </h1>
            <p className="hero__subtitle">
              O ContaComigo é uma plataforma educativa que te ensina, passo a
              passo, a poupar, planear e tomar decisões financeiras
              inteligentes — em qualquer idade.
            </p>
            <div className="hero__actions">
              <Button to="/percursos" size="lg">
                Escolher percurso
              </Button>
              <Button to="/ferramentas" variant="outline" size="lg">
                Explorar ferramentas
              </Button>
            </div>
            {continueHref !== null && targetCourse !== undefined && targetModule !== undefined && (
              <p className="hero__continue">
                <Link to={continueHref} className="hero__continue-link">
                  Continuar onde ficaste: {targetCourse.title} · Módulo {targetModule.order}
                </Link>
                {" · "}
                <Link to="/dashboard" className="hero__continue-link hero__continue-link--secondary">
                  Ver o teu dashboard
                </Link>
              </p>
            )}
            <p className="hero__continue">
              <Link to="/assistente" className="hero__continue-link hero__assistente-link">
                Tens dúvidas? Pergunta ao assistente
              </Link>
            </p>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="hero__card hero__card--main">
              <span className="hero__card-label">Poupança do mês</span>
              <span className="hero__card-value">125,00 €</span>
              <span className="hero__card-bar">
                <span className="hero__card-fill" />
              </span>
            </div>
            <div className="hero__card hero__card--small hero__card--a">
              <span className="hero__dot hero__dot--success" />
              <span>Orçamento em dia</span>
            </div>
            <div className="hero__card hero__card--small hero__card--b">
              <span className="hero__dot hero__dot--accent" />
              <span>Objetivo: bicicleta</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Como funciona ---------- */}
      <section className="section" aria-labelledby="como-funciona-title">
        <div className="container">
          <div id="como-funciona-title">
            <SectionTitle
              eyebrow="Como funciona"
              title="Aprender sobre dinheiro é simples"
              description="Segue estes quatro passos e constrói, aos poucos, uma relação saudável com o dinheiro."
            />
          </div>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.number} className="steps__item">
                <span className="steps__number" aria-hidden="true">
                  {step.number}
                </span>
                <h3 className="steps__title">{step.title}</h3>
                <p className="steps__description">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Percursos (pré-visualização) ---------- */}
      <section
        className="section section--alt"
        aria-labelledby="percursos-title"
      >
        <div className="container">
          <div id="percursos-title">
            <SectionTitle
              eyebrow="Percursos"
              title="Um caminho para cada idade"
              description="Do mealheiro do 1.º Ciclo ao orçamento dos adultos: escolhe o percurso feito para a tua fase da vida."
            />
          </div>
          <div className="cards-grid cards-grid--3">
            {previewCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          <div className="section__cta">
            <Button to="/percursos" variant="outline">
              Ver todos os percursos
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Ferramentas (pré-visualização) ---------- */}
      <section
        className="section"
        aria-labelledby="ferramentas-title"
      >
        <div className="container">
          <SectionTitle
            id="ferramentas-title"
            eyebrow="Ferramentas"
            title="Aprende na prática"
            description="Calculadoras e simuladores simples para experimentares conceitos reais com os teus próprios números."
          />
          <div className="cards-grid cards-grid--4">
            {previewTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
          <div className="section__cta">
            <Button to="/ferramentas" variant="outline">
              Ver todas as ferramentas
            </Button>
          </div>
        </div>
      </section>

      {/* ---------- Chamada final ---------- */}
      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta">
            <h2 className="cta__title" id="cta-title">
              Começa hoje a tua jornada financeira
            </h2>
            <p className="cta__text">
              Escolhe o teu percurso e descobre como pequenas decisões diárias
              podem transformar o teu futuro.
            </p>
            <div className="cta__actions">
              <Button to="/percursos" size="lg">
                Escolher percurso
              </Button>
              <Button to="/sobre" variant="ghost" size="lg">
                Saber mais
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
