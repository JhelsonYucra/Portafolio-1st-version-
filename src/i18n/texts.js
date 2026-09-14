// Única fuente de verdad para todo el contenido bilingüe del sitio.
// Para editar textos no hace falta tocar ningún componente.

export const LANGS = ["es", "en"];
export const DEFAULT_LANG = "es";

export const HTML_LANG = { es: "es", en: "en" };

export const texts = {
  es: {
    nav: {
      home: "Inicio",
      projects: "Proyectos",
      contact: "Contacto",
      toggleLabel: "Cambiar idioma a inglés",
      skipToContent: "Saltar al contenido",
    },
    home: {
      role: "Java Backend Developer",
      title: "Hola, soy Jhelson Yucra",
      intro:
        "Desarrollador enfocado en backend con Java y Spring Boot. Construyo APIs REST conectadas a bases de datos relacionales, aplicando arquitectura en capas, validaciones y manejo estructurado de errores.",
      ctaProjects: "Ver proyectos",
      ctaGithub: "GitHub",
      ctaLinkedin: "LinkedIn",
      stackTitle: "Stack principal",
      whatIDoTitle: "Lo que hago",
      whatIDoItems: [
        "Construir APIs REST con Spring Boot + JPA/Hibernate",
        "Diseñar servicios backend con arquitectura en capas",
        "Usar DTOs, validaciones y manejo de excepciones",
        "Integrar bases de datos relacionales (MySQL, SQL Server, PostgreSQL)",
        "Documentar APIs con Swagger / OpenAPI",
        "Aplicar fundamentos de microservicios (modularidad, bajo acoplamiento)",
        "Escribir tests con JUnit",
        "Conectar frontends en React a APIs propias",
      ],
    },
    projects: {
      title: "Proyectos",
      desc: "Trabajo backend con Java y Spring Boot, más una integración con React en el frontend.",
      github: "Código",
      demo: "Demo en vivo",
      externalHint: "(abre en una pestaña nueva)",
    },
    contact: {
      title: "Contacto",
      desc: "Disponible para prácticas, posiciones trainee o colaboración en proyectos.",
      email: "Correo",
      linkedin: "LinkedIn",
      github: "GitHub",
      location: "Ubicación",
      locationValue: "Perú · remoto o híbrido",
      copy: "Copiar",
      copied: "Copiado",
    },
    notFound: {
      title: "Página no encontrada",
      desc: "La ruta que buscas no existe.",
      back: "Volver al inicio",
    },
    footer: {
      role: "Java Backend Developer",
      builtWith: "Hecho con React y Vite",
    },
  },

  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      contact: "Contact",
      toggleLabel: "Switch language to Spanish",
      skipToContent: "Skip to content",
    },
    home: {
      role: "Java Backend Developer",
      title: "Hi, I'm Jhelson Yucra",
      intro:
        "Backend developer focused on Java and Spring Boot. I build REST APIs connected to relational databases, applying layered architecture, validation and structured error handling.",
      ctaProjects: "View projects",
      ctaGithub: "GitHub",
      ctaLinkedin: "LinkedIn",
      stackTitle: "Core stack",
      whatIDoTitle: "What I do",
      whatIDoItems: [
        "Build REST APIs with Spring Boot + JPA/Hibernate",
        "Design backend services with layered architecture",
        "Use DTOs, validation and exception handling",
        "Integrate relational databases (MySQL, SQL Server, PostgreSQL)",
        "Document APIs with Swagger / OpenAPI",
        "Apply microservices fundamentals (modularity, low coupling)",
        "Write tests with JUnit",
        "Connect React frontends to custom APIs",
      ],
    },
    projects: {
      title: "Projects",
      desc: "Backend work with Java and Spring Boot, plus a React integration on the frontend.",
      github: "Code",
      demo: "Live demo",
      externalHint: "(opens in a new tab)",
    },
    contact: {
      title: "Contact",
      desc: "Open to internships, trainee roles or project collaboration.",
      email: "Email",
      linkedin: "LinkedIn",
      github: "GitHub",
      location: "Location",
      locationValue: "Peru · remote or hybrid",
      copy: "Copy",
      copied: "Copied",
    },
    notFound: {
      title: "Page not found",
      desc: "That route doesn't exist.",
      back: "Back to home",
    },
    footer: {
      role: "Java Backend Developer",
      builtWith: "Built with React and Vite",
    },
  },
};

// Stack mostrado en el hero. Antes eran 5 imágenes de img.shields.io:
// 5 requests a un tercero, sin width/height (layout shift) y con riesgo de
// romper el hero si ese servicio falla. Ahora se renderizan como chips CSS.
export const stack = [
  { label: "Java", tone: "java" },
  { label: "Spring Boot", tone: "spring" },
  { label: "REST APIs", tone: "api" },
  { label: "JPA / Hibernate", tone: "api" },
  { label: "MySQL", tone: "db" },
  { label: "PostgreSQL", tone: "db" },
  { label: "React", tone: "react" },
];

// Los proyectos viven aquí, no incrustados en el JSX.
// `title` es un string plano cuando no cambia entre idiomas.
export const projects = [
  {
    id: "movie-rental-api",
    featured: true,
    title: { es: "Movie Rental API", en: "Movie Rental API" },
    badge: { es: "Proyecto principal", en: "Main project" },
    stack: ["Java", "Spring Boot", "JPA", "JWT", "Swagger", "MySQL"],
    bullets: {
      es: [
        "API para gestionar un catálogo de películas con roles ADMIN/USER",
        "Autenticación y autorización con JWT",
        "Búsqueda, filtros, paginación y ordenamiento",
        "Documentación con Swagger UI",
      ],
      en: [
        "API to manage a movie catalog with ADMIN/USER roles",
        "Authentication and authorization using JWT",
        "Search, filters, pagination and sorting",
        "API documentation using Swagger UI",
      ],
    },
    github: "https://github.com/JhelsonYucra/MovieRental-Project",
    demo: null,
  },
  {
    id: "movie-crud-spring",
    featured: false,
    title: { es: "Movie CRUD Spring", en: "Movie CRUD Spring" },
    badge: null,
    stack: ["Java", "Spring Boot", "Spring Data JPA", "SQL"],
    bullets: {
      es: [
        "CRUD completo de películas",
        "Validaciones y manejo básico de excepciones",
        "Integración con base de datos relacional",
      ],
      en: [
        "Full movie CRUD backend",
        "Validation and basic error handling",
        "Integration with relational database",
      ],
    },
    github: "https://github.com/JhelsonYucra/alquiler-peliculas-springboot",
    demo: null,
  },
  {
    id: "react-tasks-app",
    featured: false,
    title: { es: "React Tasks App", en: "React Tasks App" },
    badge: null,
    stack: ["React", "Vite", "MockAPI"],
    bullets: {
      es: [
        "CRUD de tareas integrado con API REST",
        "Componentes funcionales y hooks",
        "Despliegue en Vercel",
      ],
      en: [
        "Tasks CRUD integrated with REST API",
        "Functional components and hooks",
        "Deployed on Vercel",
      ],
    },
    github: "https://github.com/JhelsonYucra/react-crud-tareas",
    demo: "https://react-crud-tareas.vercel.app",
  },
];

export const social = {
  email: "jhelson.jyucra@gmail.com",
  github: "https://github.com/JhelsonYucra",
  githubHandle: "github.com/JhelsonYucra",
  linkedin: "https://www.linkedin.com/in/jhelsonyucraaraca",
  linkedinHandle: "/in/jhelsonyucraaraca",
};
