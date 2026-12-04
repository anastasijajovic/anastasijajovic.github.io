import { profile } from '../data/portfolio'
import { useLang } from '../i18n'

export default function Hero() {
  const { t } = useLang(); const h = t.hero
  return <section className="hero">
    <div className="hero-copy">
      <p className="badge reveal"><i /> {h.badge}</p>
      <h1 className="reveal">{h.hello}<br /><span className="gradient-text">{h.firstName}</span></h1>
      <p className="lead reveal">{h.intro}</p>
      <div className="hero-actions reveal">
        <a className="button primary" href="#projects">{h.ctaWork} <span>→</span></a>
        <a className="button ghost" href={profile.cv} target="_blank" rel="noreferrer">{h.ctaCv} ↗</a>
      </div>
      <div className="socials reveal">
        <span className="location">◎ {h.location}</span>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </div>
    </div>
    <div className="hero-visual reveal">
      <div className="photo-frame">
        <div className="photo-glow" />
        <img src={profile.avatar} alt={profile.name} />
        <div className="photo-note"><span>✦</span> {h.photoNote}</div>
      </div>
    </div>
    <a className="scroll-hint" href="#about"><span className="mouse" />{h.scroll}</a>
  </section>
}
