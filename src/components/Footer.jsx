import { person } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <strong>{person.name}</strong>
          <p className="muted">Java Backend Developer | Spring Boot Developer</p>
        </div>
        <div className="foot-links">
          <a href={`mailto:${person.email}`}>Email</a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <a href="#home" className="btn ghost sm">Back to top</a>
      </div>
      <p className="copy">© {new Date().getFullYear()} {person.name}. All rights reserved.</p>
      <div className="foot-glow" aria-hidden="true" />
    </footer>
  )
}
