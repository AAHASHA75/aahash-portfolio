import { person } from '../data'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="reveal">About me</h2>
        <div className="about-grid">
          <p className="about-text glass reveal">{person.about}</p>
          <div className="about-facts reveal" style={{ '--d': '.15s' }}>
            <div className="glass fact"><strong>Focus</strong><span>Java backend development</span></div>
            <div className="glass fact"><strong>Education</strong><span>B.E. Electronics and Instrumentation Engineering, BIT (2023–2027)</span></div>
            <div className="glass fact"><strong>Stack</strong><span>Java, Spring Boot, Hibernate, MySQL</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
