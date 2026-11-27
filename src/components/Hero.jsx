import { useEffect, useState } from 'react'
import profile from '../assets/profile.jpg'
import { person, floaters } from '../data'

// Types and deletes each role in a loop.
function useTypewriter(words) {
  const [text, setText] = useState('')
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setText(words[0]); return }
    let w = 0, c = 0, del = false, t
    const tick = () => {
      const word = words[w]
      c += del ? -1 : 1
      setText(word.slice(0, c))
      let delay = del ? 40 : 90
      if (!del && c === word.length) { del = true; delay = 1400 }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; delay = 300 }
      t = setTimeout(tick, delay)
    }
    tick()
    return () => clearTimeout(t)
  }, [words])
  return text
}

export default function Hero() {
  const typed = useTypewriter(person.roles)
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <i key={i} className="particle" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i * 1.7)}s`, animationDuration: `${10 + (i % 5) * 3}s` }} />
        ))}
      </div>
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hello rise" style={{ '--d': '0s' }}>Hi, I am</p>
          <h1 className="rise" style={{ '--d': '.1s' }}>{person.name}</h1>
          <p className="typed rise" style={{ '--d': '.2s' }}>{typed}<span className="caret" /></p>
          <p className="lead rise" style={{ '--d': '.3s' }}>{person.intro}</p>
          <div className="btn-row rise" style={{ '--d': '.4s' }}>
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="/resume.pdf" download="AAHASH_Resume.pdf" className="btn ghost">Download Resume</a>
          </div>
          <div className="social rise" style={{ '--d': '.5s' }}>
            <a href={person.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="photo-wrap rise" style={{ '--d': '.3s' }}>
          <div className="photo-float">
            <div className="ring" />
            <img src={profile} alt="Portrait of AAHASH" className="photo" />
            {floaters.map((src, i) => (
              <img key={src} src={src} alt="" className={`floater f${i}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
