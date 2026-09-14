import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";
import { stack, social } from "../i18n/texts";

export default function Home() {
  const { t } = useLang();
  const h = t.home;

  return (
    <section className="section home-grid">
      <div className="home-hero">
        <p className="hero-role">
          <span className="hero-dot" aria-hidden="true" />
          {h.role}
        </p>

        <h1 className="title">{h.title}</h1>
        <p className="intro">{h.intro}</p>

        <div className="buttons">
          <Link to="/projects" className="btn btn-primary">
            {h.ctaProjects}
          </Link>
          <a
            href={social.github}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-outline"
          >
            {h.ctaGithub}
          </a>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-ghost"
          >
            {h.ctaLinkedin}
          </a>
        </div>

        <div className="stack-block">
          <h2 className="eyebrow">{h.stackTitle}</h2>
          <ul className="stack-badges">
            {stack.map((item) => (
              <li key={item.label} className={`chip chip-${item.tone}`}>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="home-side">
        <div className="card-block">
          <h2 className="section-title">{h.whatIDoTitle}</h2>
          <ul className="skills-list">
            {h.whatIDoItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}
