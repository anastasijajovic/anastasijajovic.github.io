import { useEffect, useState } from 'react'
import { useLang } from '../i18n'
export default function ScrollTop() {
  const { t } = useLang()
  const [show, setShow] = useState(false)
  useEffect(() => { const f = () => setShow(scrollY > 600); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <button className={'scroll-top' + (show ? ' show' : '')} onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t.toTop}>↑</button>
}
