export default function ProjectGallery({ images, label }) {
  return <div className="project-gallery" aria-label={label}>{images.map(image => <a href={image.src} target="_blank" rel="noreferrer" key={image.alt}><img src={image.src} alt={image.alt} loading="lazy" /></a>)}</div>
}
