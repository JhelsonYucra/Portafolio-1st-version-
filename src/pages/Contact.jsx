const texts = {
  es: {
    title: "Contacto",
    desc:
      "Si deseas contactarme para prácticas, posiciones trainee o colaboración en proyectos, estos son mis datos:",
    email: "Correo",
    linkedin: "LinkedIn",
    github: "GitHub"
  },
  en: {
    title: "Contact",
    desc:
      "If you want to reach out for internships, trainee roles or collaboration on projects, here are my details:",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub"
  }
};

export default function Contact({ lang }) {
  const t = texts[lang];

  return (
    <section className="section">
      <h2 className="section-title">{t.title}</h2>
      <p className="section-description">{t.desc}</p>

      <div className="contact-info">
        <p>
          <strong>{t.email}:</strong> jhelson.jyucra@gmail.com
        </p>
        <p>
          <strong>{t.linkedin}:</strong>{" "}
          <a
            href="https://www.linkedin.com/in/jhelsonyucraaraca"
            target="_blank"
            rel="noreferrer"
          >
            /in/jhelsonyucraaraca
          </a>
        </p>
        <p>
          <strong>{t.github}:</strong>{" "}
          <a
            href="https://github.com/JhelsonYucra"
            target="_blank"
            rel="noreferrer"
          >
            github.com/JhelsonYucra
          </a>
        </p>
      </div>
    </section>
  );
}
