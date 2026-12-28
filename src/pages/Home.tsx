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
      "Há um para cada ano, do 3.º ao 12.º, e um para adultos.",
  },
  {
    number: "2",
    title: "Aprende ao teu ritmo",
    description:
      "Faz aulas curtas sobre poupança, orçamento, juros, crédito e impostos.",
  },
  {
    number: "3",
    title: "Faz contas nos simuladores",
    description:
      "Muda os valores e vê o que acontece ao resultado.",
  },
  {
    number: "4",
    title: "Acompanha o teu progresso",
    description:
      "Vê as aulas que já fizeste e as medalhas que ganhaste.",
  },
];

/**
 * Homepage do ContaComigo: hero, escada dos percursos, como funciona,
 * pré-visualização das ferramentas e chamada final à ação.
 */
export function Home() {
  const orderedCourses = [...pathGroups].sort((a, b) => a.order - b.order);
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
              Aulas curtas e simuladores para aprenderes a poupar, a fazer um
              orçamento e a perceber juros, crédito e impostos. Grátis e sem
              registo obrigatório.
            </p>
            <div className="hero__actions">
              <Button to="/percursos" size="lg">
                Escolher percurso
              </Button>
              <Button to="/ferramentas" variant="outline" size="lg">
                Ver ferramentas
              </Button>
            </div>
            {continueHref !== null && targetCourse !== undefined && targetModule !== undefined && (
              <p className="hero__continue">
                <Link to={continueHref} className="hero__continue-link">
                  Continuar onde ficaste: {targetCourse.title} · Aula {targetModule.order}
                </Link>
                {" · "}
                <Link to="/dashboard" className="hero__continue-link hero__continue-link--secondary">
                  Ver o meu progresso
                </Link>
              </p>
            )}
            <p className="hero__continue">
              <Link to="/assistente" className="hero__continue-link hero__assistente-link">
                Tens dúvidas? Pergunta ao assistente
              </Link>
            </p>
          </div>
          {/* Folha de contas: exemplo decorativo. */}
          <div className="hero__sheet" aria-hidden="true">
            <div className="hero__sheet-row hero__sheet-row--main">
              <span>Poupança do mês</span>
              <span className="hero__sheet-value">125,00 €</span>
              <span className="hero__sheet-bar">
                <span className="hero__sheet-fill" />
              </span>
            </div>
            <div className="hero__sheet-row">
              <span className="hero__dot hero__dot--success" />
              <span>Orçamento em dia</span>
            </div>
            <div className="hero__sheet-row">
              <span className="hero__dot hero__dot--accent" />
              <span>Objetivo: bicicleta</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Percursos: a escada ---------- */}
      <section className="section home-paths" aria-labelledby="percursos-title">
        <div className="container">
          <SectionTitle
            id="percursos-title"
            eyebrow="Percursos"
            title="Do 3.º ano aos adultos"
            description="Começa no teu ano. Se quiseres rever alguma coisa, espreita os anteriores."
          />
          <div className="path-stairs">
            {orderedCourses.map((course) => (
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

      {/* ---------- Como funciona ---------- */}
      <section className="section section--alt" aria-labelledby="como-funciona-title">
        <div className="container">
          <SectionTitle
            id="como-funciona-title"
            title="Como funciona"
            description="Quatro passos, ao teu ritmo."
          />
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

      {/* ---------- Ferramentas (pré-visualização) ---------- */}
      <section className="section" aria-labelledby="ferramentas-title">
        <div className="container split">
          <div>
            <SectionTitle
              id="ferramentas-title"
              eyebrow="Ferramentas"
              title="Faz as contas com os teus números"
              description="Há sete simuladores: poupança, juros, inflação, orçamento, crédito e investimento."
            />
            <Button to="/ferramentas" variant="outline">
              Ver todas as ferramentas
            </Button>
          </div>
          <div className="ledger">
            {previewTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Chamada final ---------- */}
      <section className="cta" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta__inner">
            <div>
              <h2 className="cta__title" id="cta-title">
                Por onde queres começar?
              </h2>
              <p className="cta__text">
                Escolhe o teu ano e faz a primeira aula. Não precisas de criar
                conta.
              </p>
            </div>
            <div className="cta__actions">
              <Button to="/percursos" size="lg">
                Escolher percurso
              </Button>
              <Button to="/sobre" variant="ghost" size="lg">
                Conhecer o projeto
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
