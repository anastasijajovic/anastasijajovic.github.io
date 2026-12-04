import { useLang } from '../i18n'
import SectionTitle from './SectionTitle'

export default function Journey() {
  const { t } = useLang(); const j = t.journey
  return <section id="journey" className="section">
    <SectionTitle eyebrow={j.eyebrow} title={j.title} />
    <ol className="timeline">{j.items.map(item => <li className={'timeline-item reveal' + (item.current ? ' current' : '')} key={item.title}>
      <span className="dot" />
      <p className="timeline-year">{item.year}</p>
      <div className="timeline-body card">
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        {item.link && <a className="timeline-link" href={item.link} target="_blank" rel="noreferrer">{item.linkLabel} ↗</a>}
      </div>
    </li>)}</ol>
  </section>
}
