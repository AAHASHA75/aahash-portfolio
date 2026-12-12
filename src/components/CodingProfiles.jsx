import { profiles } from '../data'

// Logo files live in src/assets/platform-logos/ (swap in the official files if you have them).
const logos = import.meta.glob('../assets/platform-logos/*.svg', { eager: true, import: 'default' })

export default function CodingProfiles() {
  return (
    <section id="coding-profiles" className="section alt">
      <div className="container">
        <h2 className="reveal">Coding profiles</h2>
        <div className="profile-grid">
          {profiles.map((p, i) => (
            <div className="glass profile reveal" key={p.name} style={{ '--d': `${i * 0.1}s` }}>
              <img src={logos[`../assets/platform-logos/${p.file}.svg`]} alt={`${p.name} logo`} width="64" height="64" className="plat-logo" style={{ animationDelay: `${-i * 0.8}s` }} />
              <h3>{p.name}</h3>
              <p className="muted">{p.desc}</p>
              <a className="btn ghost sm" href={p.url} target="_blank" rel="noopener noreferrer">Visit Profile</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
