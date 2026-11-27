import { projects } from '../data'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="reveal">Projects</h2>
        <div className="project-grid">
          {projects.map((p, i) => (
            <article className="glass project reveal" key={p.name} style={{ '--d': `${i * 0.12}s` }}>
              <h3>{p.name}</h3>
              <p className="muted">{p.desc}</p>
              <div className="badges">{p.tech.map((t) => <span className="badge small" key={t}>{t}</span>)}</div>
              <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              {p.github && (
                <a className="btn ghost sm" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`}>GitHub</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
