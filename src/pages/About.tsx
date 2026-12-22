import { Button } from "../components/Button";
import { PageTitle } from "../components/PageTitle";
import { SectionTitle } from "../components/SectionTitle";
import "../styles/Estilo-paginas/About.css";

const AUDIENCES = [
  {
    title: "Crianças",
    description:
      "Aprendem para que serve o dinheiro, de onde vem e como se poupa.",
  },
  {
    title: "Adolescentes e jovens",
    description:
      "Aprendem a gerir a semanada e o primeiro ordenado, e a perceber bancos, juros e impostos.",
  },
  {
    title: "Adultos",
    description:
      "Organizam o orçamento da casa, percebem o crédito e preparam a reforma.",
  },
];

const ORGANIZATION = [
  {
    title: "Percursos por ano",
    description:
      "Há um percurso para cada ano, do 3.º ao 12.º, e um para adultos.",
  },
  {
    title: "Ferramentas",
    description:
      "Sete simuladores para fazeres contas com os teus números.",
  },
  {
    title: "Progresso",
    description:
      "Vês as aulas que já fizeste, as medalhas que ganhaste e o que falta.",
  },
];

/**
 * Página Sobre: o que é o ContaComigo, objetivo, público,
 * organização e nota de projeto PAP.
 */
export function About() {
  return (
    <>
      <PageTitle title="Sobre" />
      <section className="section" aria-labelledby="sobre-title">
        <div className="container">
          <SectionTitle
            id="sobre-title"
            headingLevel="h1"
            eyebrow="Sobre o projeto"
            title="O que é o ContaComigo?"
            description="É um site de literacia financeira, com aulas curtas e simuladores, para aprenderes a gerir o teu dinheiro."
          />
          <div className="split about-goal">
            <h2 className="about-goal__title">O objetivo</h2>
            <div className="about-goal__text">
              <p>
                Falar de dinheiro não devia ser complicado. Aqui explicamos com
                palavras simples, e cada pessoa avança ao seu ritmo.
              </p>
              <p>
                Vais perceber o que é o dinheiro, como se poupa, como se faz um
                orçamento e como funcionam os juros, o crédito, a inflação e os
                impostos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="destinatarios-title">
        <div className="container split">
          <SectionTitle
            id="destinatarios-title"
            eyebrow="Para quem"
            title="A quem se destina?"
            description="A quem anda na escola, a partir do 3.º ano, e a adultos."
          />
          <div className="ledger">
            {AUDIENCES.map((item) => (
              <article key={item.title} className="about-row">
                <h3 className="about-row__title">{item.title}</h3>
                <p className="about-row__text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="organizacao-title">
        <div className="container split">
          <SectionTitle
            id="organizacao-title"
            eyebrow="Organização"
            title="Como está organizado?"
            description="Em percursos, ferramentas e uma página com o teu progresso."
          />
          <div className="ledger">
            {ORGANIZATION.map((item) => (
              <article key={item.title} className="about-row">
                <h3 className="about-row__title">{item.title}</h3>
                <p className="about-row__text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-pap" aria-labelledby="pap-title">
        <div className="container">
          <div className="split about-goal">
            <h2 className="about-goal__title" id="pap-title">
              Um projeto de PAP
            </h2>
            <div className="about-goal__text">
              <p>
                O ContaComigo é um projeto desenvolvido no âmbito da Prova de
                Aptidão Profissional (PAP).
              </p>
              <Button to="/percursos">Ver os percursos</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
