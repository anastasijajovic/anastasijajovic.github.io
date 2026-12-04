import { useEffect, useState } from 'react'
import { useLang } from '../i18n'
import LangToggle from './LangToggle'

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => { const f = () => setScrolled(scrollY > 20); addEventListener('scroll', f, { passive: true }); f(); return () => removeEventListener('scroll', f) }, [])
  return <header id="top" className={scrolled ? 'scrolled' : ''}>
    <div className="header-inner">
      <a className="logo" href="#top">AJ<span>.</span></a>
      <nav className={open ? 'open' : ''}>{t.nav.map(([label, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>)}</nav>
      <div className="header-actions">
        <LangToggle />
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open}>{open ? '×' : '☰'}</button>
      </div>
    </div>
  </header>
}
