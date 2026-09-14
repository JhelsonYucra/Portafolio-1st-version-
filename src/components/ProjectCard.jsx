import { useLang } from "../i18n/LangContext";

const ArrowIcon = () => (
  <svg
    className="link-icon"
    viewBox="0 0 16 16"
    width="12"
    height="12"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ProjectCard({ project }) {
  const { lang, t } = useLang();

  const title = project.title[lang];
  const bullets = project.bullets[lang];
  const badge = project.badge?.[lang];

  return (
    <article className={`card${project.featured ? " card-featured" : ""}`}>
      <header className="card-head">
        <h3 className="card-title">{title}</h3>
        {badge && <span className="card-badge">{badge}</span>}
      </header>

      <ul className="card-stack" aria-label="stack">
        {project.stack.map((tech) => (
          <li key={tech} className="tech-chip">
            {tech}
          </li>
        ))}
      </ul>

      <ul className="card-list">
        {bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      <div className="card-links">
        {project.github && (
          <a
            className="card-link"
            href={project.github}
            target="_blank"
            rel="noreferrer noopener"
          >
            {t.projects.github}
            <ArrowIcon />
            <span className="sr-only">{t.projects.externalHint}</span>
          </a>
        )}
        {project.demo && (
          <a
            className="card-link card-link-primary"
            href={project.demo}
            target="_blank"
            rel="noreferrer noopener"
          >
            {t.projects.demo}
            <ArrowIcon />
            <span className="sr-only">{t.projects.externalHint}</span>
          </a>
        )}
      </div>
    </article>
  );
}
