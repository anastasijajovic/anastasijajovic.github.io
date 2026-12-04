import { useEffect, useState } from 'react'
export default function PageProgress() {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const update = () => setValue((scrollY / (document.documentElement.scrollHeight - innerHeight)) * 100 || 0)
    addEventListener('scroll', update, { passive: true }); update()
    return () => removeEventListener('scroll', update)
  }, [])
  return <div className="progress" style={{ transform: `scaleX(${value / 100})` }} />
}
