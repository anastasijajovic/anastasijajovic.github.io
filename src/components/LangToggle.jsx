import { useLang } from '../i18n'
export default function LangToggle() {
  const { lang, setLang } = useLang()
  return <div className="lang-toggle" role="group" aria-label="Jezik / Language">
    {['sr', 'en'].map(l => <button key={l} className={lang === l ? 'active' : ''} onClick={() => setLang(l)} aria-pressed={lang === l}>{l.toUpperCase()}</button>)}
  </div>
}
