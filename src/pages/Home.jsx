const texts = {
  es: {
    role: "Java Backend Trainee",
    title: "Hola, soy Jhelson Yucra",
    intro:
      "Desarrollador enfocado en backend con Java y Spring Boot. Construyo APIs REST conectadas a bases de datos relacionales, aplicando arquitectura en capas, validaciones y manejo estructurado de errores. Este es mi portafolio técnico.",
    whatIDoTitle: "Lo que hago",
    whatIDoItems: [
      "Construir APIs REST usando Spring Boot + JPA/Hibernate",
      "Diseñar servicios backend con arquitectura en capas",
      "Usar DTOs, validaciones y manejo de excepciones",
      "Integrar bases de datos relacionales (MySQL, SQL Server, PostgreSQL)",
      "Documentar APIs con Swagger / OpenAPI",
      "Aplicar fundamentos de microservicios (modularidad, bajo acoplamiento)",
      "Escribir tests básicos con JUnit",
      "Conectar frontends (React) a APIs propias"
    ]
  },
  en: {
    role: "Java Backend Trainee",
    title: "Hi, I'm Jhelson Yucra",
    intro:
      "Backend developer focused on Java and Spring Boot. I build REST APIs connected to relational databases, applying layered architecture, validation and structured error handling. This is my technical portfolio.",
    whatIDoTitle: "What I Do",
    whatIDoItems: [
      "Build REST APIs using Spring Boot + JPA/Hibernate",
      "Design backend services with layered architecture",
      "Use DTOs, validation and exception handling",
      "Integrate relational databases (MySQL, SQL Server, PostgreSQL)",
      "Document APIs with Swagger / OpenAPI",
      "Apply microservices fundamentals (modularity, low coupling)",
      "Write basic automated tests with JUnit",
      "Connect frontends (React) to custom APIs"
    ]
  }
};

export default function Home({ lang }) {
  const t = texts[lang];

  return (
    <section className="section home-two-columns">
      {/* HERO */}
      <div className="home-hero">
        <p className="hero-role">{t.role}</p>
        <h1 className="title">{t.title}</h1>

        <p className="intro">{t.intro}</p>

        <div className="buttons">
          <a
            href="https://github.com/JhelsonYucra"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jhelsonyucraaraca"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            LinkedIn
          </a>
        </div>

        {/* badges */}
        <div className="stack-badges">
          <img
            src="https://img.shields.io/badge/Java-%23ED8B00.svg?style=flat&logo=java&logoColor=white"
            alt="Java"
          />
          <img
            src="https://img.shields.io/badge/Spring_Boot-%236DB33F.svg?style=flat&logo=springboot&logoColor=white"
            alt="Spring Boot"
          />
          <img
            src="https://img.shields.io/badge/REST_APIs-%23007ACC.svg?style=flat"
            alt="REST APIs"
          />
          <img
            src="https://img.shields.io/badge/MySQL-%234479A1.svg?style=flat&logo=mysql&logoColor=white"
            alt="MySQL"
          />
          <img
            src="https://img.shields.io/badge/React-Basic-%2361DAFB.svg?style=flat&logo=react&logoColor=black"
            alt="React basic"
          />
        </div>
      </div>

      {/* WHAT I DO */}
      <div className="home-side">
        <div className="card-block">
          <h2 className="section-title">{t.whatIDoTitle}</h2>
          <ul className="skills-list">
            {t.whatIDoItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

