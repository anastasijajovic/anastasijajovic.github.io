export default function SectionTitle({ eyebrow, title, copy }) {
  return <div className="section-title reveal"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>
}
