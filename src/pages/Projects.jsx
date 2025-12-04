import ProjectCard from "../components/ProjectCard";

const texts = {
  es: {
    title: "Proyectos",
    desc:
      "Estos proyectos representan mi enfoque en desarrollo backend con Java y Spring Boot, además de un ejemplo de integración con React en el frontend."
  },
  en: {
    title: "Projects",
    desc:
      "These projects represent my focus on backend development with Java and Spring Boot, plus a sample of integration with React on the frontend."
  }
};

export default function Projects({ lang }) {
  const t = texts[lang];

  return (
    <section className="section">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-description">{t.desc}</p>

      <div className="cards-grid">
        <ProjectCard
          title={
            lang === "es"
              ? "Movie Rental API (Proyecto principal)"
              : "Movie Rental API (Main project)"
          }
          stack="Java · Spring Boot · JPA · JWT · Swagger · MySQL"
          bullets={
            lang === "es"
              ? [
                  "API para gestionar un catálogo de películas con roles ADMIN/USER",
                  "Autenticación y autorización con JWT",
                  "Búsqueda, filtros, paginación y ordenamiento",
                  "Documentación con Swagger UI"
                ]
              : [
                  "API to manage a movie catalog with ADMIN/USER roles",
                  "Authentication and authorization using JWT",
                  "Search, filters, pagination and sorting",
                  "API documentation using Swagger UI"
                ]
          }
          github="https://github.com/JhelsonYucra/MovieRental-Project"
        />

        <ProjectCard
          title={lang === "es" ? "Movie CRUD Spring" : "Movie CRUD Spring"}
          stack="Java · Spring Boot · Spring Data JPA · SQL"
          bullets={
            lang === "es"
              ? [
                  "CRUD completo de películas",
                  "Validaciones y manejo básico de excepciones",
                  "Integración con base de datos relacional"
                ]
              : [
                  "Full movie CRUD backend",
                  "Validation and basic error handling",
                  "Integration with relational database"
                ]
          }
          github="https://github.com/JhelsonYucra/alquiler-peliculas-springboot"
        />

        <ProjectCard
          title={lang === "es" ? "React Tasks App" : "React Tasks App"}
          stack="React · Vite · MockAPI"
          bullets={
            lang === "es"
              ? [
                  "CRUD de tareas integrado con API REST",
                  "Componentes funcionales y hooks",
                  "Despliegue en Vercel"
                ]
              : [
                  "Tasks CRUD integrated with REST API",
                  "Functional components and hooks",
                  "Deployed on Vercel"
                ]
          }
          demo="https://react-crud-tareas.vercel.app"
          github="https://github.com/JhelsonYucra/react-crud-tareas"
        />
      </div>
    </section>
  );
}
