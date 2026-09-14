import ProjectCard from "../components/ProjectCard";
import { useLang } from "../i18n/LangContext";
import { projects } from "../i18n/texts";

export default function Projects() {
  const { t } = useLang();

  return (
    <section className="section">
      <header className="section-head">
        <h1 className="section-title section-title-lg">{t.projects.title}</h1>
        <p className="section-description">{t.projects.desc}</p>
      </header>

      <div className="cards-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
