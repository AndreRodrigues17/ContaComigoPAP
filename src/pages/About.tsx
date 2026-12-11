import { Button } from "../components/Button";
import { SectionTitle } from "../components/SectionTitle";
import "../styles/Estilo-paginas/About.css";

const AUDIENCES = [
  {
    title: "Crianças",
    description:
      "Descobrem o valor do dinheiro e aprendem a poupar de forma divertida e segura.",
  },
  {
    title: "Adolescentes e jovens",
    description:
      "Aprendem a gerir a semanada e os primeiros rendimentos com autonomia.",
  },
  {
    title: "Adultos",
    description:
      "Organizam o orçamento, evitam dívidas e planeiam o futuro com confiança.",
  },
];

const ORGANIZATION = [
  {
    title: "Percursos por idade",
    description:
      "Cinco percursos — do 1.º Ciclo aos adultos — cada um adaptado ao nível de quem aprende.",
  },
  {
    title: "Ferramentas práticas",
    description:
      "Calculadoras e simuladores para aplicar os conceitos à vida real.",
  },
  {
    title: "Progresso visível",
    description:
      "Acompanhamento da evolução para manter a motivação (fases futuras).",
  },
];

/**
 * Página Sobre: o que é o ContaComigo, objetivo, público,
 * organização e nota de projeto PAP.
 */
export function About() {
  return (
    <>
      <section
        className="section section--compact"
        aria-labelledby="sobre-title"
      >
        <div className="container about-hero">
          <div id="sobre-title">
            <SectionTitle
              eyebrow="Sobre o projeto"
              title="O que é o ContaComigo?"
              description="O ContaComigo é uma plataforma web de literacia financeira: um espaço onde qualquer pessoa, em qualquer idade, pode aprender a gerir melhor o seu dinheiro."
            />
          </div>
          <div className="about-card">
            <h2 className="about-card__title">O nosso objetivo educativo</h2>
            <p>
              Falar de dinheiro não devia ser complicado. O ContaComigo existe
              para tornar a educação financeira simples, clara e acessível a
              todos — sem jargões, sem pressões e ao ritmo de cada um.
            </p>
            <p>
              Aqui aprendes o essencial: o que é o dinheiro, como poupar, como
              fazer um orçamento, como funcionam os juros, o crédito e a
              inflação, e como tomar decisões conscientes no dia a dia.
            </p>
          </div>
        </div>
      </section>

      <section
        className="section section--alt"
        aria-labelledby="destinatarios-title"
      >
        <div className="container">
          <SectionTitle
            id="destinatarios-title"
            eyebrow="Para quem"
            title="A quem se destina?"
            description="A plataforma foi desenhada para acompanhar toda a família, da infância à idade adulta."
          />
          <div className="about-grid">
            {AUDIENCES.map((item) => (
              <article key={item.title} className="about-grid__card">
                <h3 className="about-grid__title">{item.title}</h3>
                <p className="about-grid__text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="organizacao-title">
        <div className="container">
          <div id="organizacao-title">
            <SectionTitle
              eyebrow="Organização"
              title="Como está organizado?"
              description="Três pilares simples que guiam toda a experiência de aprendizagem."
            />
          </div>
          <div className="about-grid">
            {ORGANIZATION.map((item) => (
              <article key={item.title} className="about-grid__card">
                <h3 className="about-grid__title">{item.title}</h3>
                <p className="about-grid__text">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section--compact"
        aria-labelledby="pap-title"
      >
        <div className="container">
          <div className="about-pap">
            <h2 className="about-pap__title" id="pap-title">
              Um projeto de PAP
            </h2>
            <p className="about-pap__text">
              O ContaComigo está a ser desenvolvido como Prova de Aptidão
              Profissional (PAP): um projeto construído por fases, com código
              organizado, acessível e pensado para crescer — do design à
              funcionalidade final.
            </p>
            <Button to="/percursos">Conhecer os percursos</Button>
          </div>
        </div>
      </section>
    </>
  );
}
