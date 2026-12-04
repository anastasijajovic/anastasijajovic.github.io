import { profile } from '../data/portfolio'
import { useLang } from '../i18n'
export default function Footer() {
  const { t } = useLang()
  return <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>{t.footer}</span></footer>
}
