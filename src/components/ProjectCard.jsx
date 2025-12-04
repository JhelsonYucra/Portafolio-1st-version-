export default function ProjectCard({ title, stack, bullets, github, demo }) {
  return (
    <article className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-stack">{stack}</p>

      <ul className="card-list">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>

      <div className="card-links">
        {github && (
          <a href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        {demo && (
          <a href={demo} target="_blank" rel="noreferrer">
            Demo
          </a>
        )}
      </div>
    </article>
  );
}
