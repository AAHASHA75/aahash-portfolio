import { useEffect, useState } from 'react'

const links = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
  ['education', 'Education'], ['certificates', 'Certificates'], ['coding-profiles', 'Coding Profiles'], ['contact', 'Contact']]

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Highlight the link of the section currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
    }, { rootMargin: '-45% 0px -50% 0px' })
    links.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => io.disconnect()
  }, [])

  return (
    <header className="nav">
      <nav className="nav-inner" aria-label="Main navigation">
        <a href="#home" className="brand">AAHASH</a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle dark and light mode">{theme === 'dark' ? '☀️' : '🌙'}</button>
          <button className={`icon-btn burger ${open ? 'x' : ''}`} onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            <span /><span /><span />
          </button>
        </div>
      </nav>
    </header>
  )
}
