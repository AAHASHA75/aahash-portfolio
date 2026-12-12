import { useEffect, useState } from 'react'
import { certificates } from '../data'

// Loads every .png in src/assets/certificates/
const images = import.meta.glob('../assets/certificates/*.png', { eager: true, import: 'default' })

export default function Certificates() {
  const [selected, setSelected] = useState(null) // certificate shown in the big popup

  // Close popup with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="certificates" className="section">
      <div className="container">
        <h2 className="reveal">Certificates</h2>
        <div className="cert-grid">
          {certificates.map((c, i) => {
            const src = images[`../assets/certificates/${c.file}.png`]
            return (
              <article className="glass cert reveal" key={c.file} style={{ '--d': `${i * 0.12}s` }}>
                <button className="cert-img" onClick={() => setSelected({ ...c, src })} aria-label={`View ${c.title} certificate`}>
                  <img src={src} alt={`${c.title} certificate`} loading="lazy" />
                </button>
                <h3>{c.title}</h3>
                <p className="muted">{c.issuer} · {c.date}</p>
                <button className="btn ghost sm" onClick={() => setSelected({ ...c, src })}>View Certificate</button>
              </article>
            )
          })}
        </div>
      </div>

      {selected && (
        <div className="cert-modal" onClick={() => setSelected(null)} role="dialog" aria-modal="true" aria-label={selected.title}>
          <div className="cert-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="cert-close" onClick={() => setSelected(null)} aria-label="Close">✕</button>
            <img src={selected.src} alt={`${selected.title} certificate`} />
          </div>
        </div>
      )}
    </section>
  )
}