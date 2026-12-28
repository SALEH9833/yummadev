import { useEffect, useState } from 'react'
import { allerA } from '../outils/interactions.js'

const TOUR = 163.4

export default function BoutonHaut() {
  const [montre, setMontre] = useState(false)
  const [avance, setAvance] = useState(0)
  useEffect(() => {
    const f = () => {
      setMontre(scrollY > innerHeight * 0.9)
      setAvance(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
    }
    addEventListener('scroll', f, { passive: true })
    f()
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <button id="haut" className={montre ? 'montre' : ''} aria-label="Revenir en haut" onClick={() => allerA(0)}>
      <svg viewBox="0 0 58 58" aria-hidden="true">
        <circle cx="29" cy="29" r="26" fill="none" stroke="#e9dfcf" strokeWidth="3" />
        <circle cx="29" cy="29" r="26" fill="none" stroke="#e8743b" strokeWidth="3" strokeLinecap="round" strokeDasharray={TOUR} strokeDashoffset={TOUR * (1 - avance)} />
      </svg>
      <i className="fa-solid fa-plane" aria-hidden="true"></i>
    </button>
  )
}
