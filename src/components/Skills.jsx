import { skills } from '../data'

export default function Skills() {
  return (
    <section id="skills" className="section alt">
      <div className="container">
        <h2 className="reveal">Skills</h2>
        <div className="skill-grid">
          {skills.map((g, gi) => (
            <div className="glass skill-card reveal" key={g.group} style={{ '--d': `${gi * 0.08}s` }}>
              <h3>{g.group}</h3>
              <div className="badges">
                {g.items.map((s, i) => (
                  <span className="badge" key={s.name}>
                    {s.icon
                      ? <img src={s.icon} alt="" width="20" height="20" loading="lazy" className="badge-icon" style={{ animationDelay: `${-i * 0.6}s` }} />
                      : <span className="badge-dot" aria-hidden="true" />}
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
