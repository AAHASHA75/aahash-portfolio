import { education } from '../data'

export default function Education() {
  return (
    <section id="education" className="section alt">
      <div className="container">
        <h2 className="reveal">Education</h2>
        <ol className="timeline">
          {education.map((e, i) => (
            <li className={`tl-item reveal ${i % 2 ? 'right' : ''}`} key={e.school} style={{ '--d': `${i * 0.1}s` }}>
              <span className="tl-icon" aria-hidden="true">{e.icon}</span>
              <div className="glass tl-card">
                <h3>{e.school}</h3>
                <p>{e.level}</p>
                <p className="muted">{e.place}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
