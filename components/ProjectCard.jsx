import ProjectGallery from './ProjectGallery'

export default function ProjectCard({ project, index, labels }) {
  return <article className={'project-card card reveal' + (project.featured ? ' featured' : '')}>
    <div className="project-top">
      <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
      {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={labels.open + ' ' + project.title}>↗</a>}
    </div>
    <p className="project-meta">{project.type}<span>{project.period}</span></p>
    <h3>{project.title}</h3>
    <p className="project-text">{project.text}</p>
    <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
    {project.photo && <figure className="project-photo"><img src={project.photo.src} alt={project.photo.alt} loading="lazy" /><figcaption>{project.photo.caption}</figcaption></figure>}
    {project.images && <ProjectGallery images={project.images} label={labels.gallery + ' ' + project.title} />}
  </article>
}
