import { useLang } from '../i18n'
import SectionTitle from './SectionTitle'

export default function Skills() {
  const { t } = useLang(); const s = t.skills
  return <section id="skills" className="section">
    <SectionTitle eyebrow={s.eyebrow} title={s.title} copy={s.copy} />
    <div className="skills-grid">
      {s.groups.map((g, i) => <div className={'skill-group card reveal' + (i === 0 ? ' wide' : '')} key={g.title}>
        <div className="skill-head"><span className="skill-icon">{g.icon}</span><h3>{g.title}</h3></div>
        <div className="pills">{g.items.map(item => {
          const [name, level] = Array.isArray(item) ? item : [item]
          return <span className="pill" key={name}>{name}{level && <em>{level}</em>}</span>
        })}</div>
      </div>)}
    </div>
  </section>
}
