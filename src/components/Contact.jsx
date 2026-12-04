import { profile } from '../data/portfolio'
import { useLang } from '../i18n'

export default function Contact() {
  const { t } = useLang(); const c = t.contact
  return <section id="contact" className="section">
    <div className="contact-card reveal">
      <p className="eyebrow">{c.eyebrow}</p>
      <h2>{c.title[0]}<br /><span className="gradient-text">{c.title[1]}</span></h2>
      <p className="section-copy">{c.copy}</p>
      <div className="contact-links">
        <a className="contact-item" href={'mailto:' + profile.email}><span>{c.emailLabel}</span><strong>{profile.email}</strong></a>
        <a className="contact-item" href={profile.linkedin} target="_blank" rel="noreferrer"><span>{c.linkedinLabel}</span><strong>LinkedIn ↗</strong></a>
      </div>
      <a className="contact-github" href={profile.github} target="_blank" rel="noreferrer">{c.github} →</a>
    </div>
  </section>
}
