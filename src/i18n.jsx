import { createContext, useContext, useEffect, useState } from 'react'
import { content } from './data/portfolio'

const LangContext = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'sr' || saved === 'en') return saved
  } catch {}
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'sr'
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content[lang].meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', content[lang].meta.description)
    try { localStorage.setItem('lang', lang) } catch {}
  }, [lang])
  return <LangContext.Provider value={{ lang, setLang, t: content[lang] }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
