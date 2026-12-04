import { useLang } from '../i18n'
import SectionTitle from './SectionTitle'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const { t } = useLang(); const p = t.projects
  return <section id="projects" className="section">
    <SectionTitle eyebrow={p.eyebrow} title={p.title} copy={p.copy} />
    <div className="bento">{p.items.map((project, i) => <ProjectCard project={project} index={i} labels={p} key={project.title} />)}</div>
  </section>
}
