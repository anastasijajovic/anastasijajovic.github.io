import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'
import PageProgress from './components/PageProgress'
import BackgroundGrid from './components/BackgroundGrid'
import useReveal from './useReveal'
import { useLang } from './i18n'

export default function App() {
  const { lang } = useLang()
  useReveal(lang)
  return <><BackgroundGrid /><PageProgress /><Header /><main><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main><Footer /><ScrollTop /></>
}
