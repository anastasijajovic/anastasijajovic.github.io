import { useLang } from '../i18n'
import SectionTitle from './SectionTitle'

export default function About() {
  const { t } = useLang(); const a = t.about
  return <section id="about" className="section">
    <SectionTitle eyebrow={a.eyebrow} title={a.title} />
    <div className="about-grid">
      <div className="about-text reveal">
        <p className="large-copy">{a.lead}</p>
        <p className="highlight">{a.current}</p>
        <p>{a.body}</p>
      </div>
      <div className="stats">
        {a.stats.map(s => <div className="stat card reveal" key={s.label}><strong className="gradient-text">{s.number}</strong><span>{s.label}</span></div>)}
      </div>
    </div>
  </section>
}
