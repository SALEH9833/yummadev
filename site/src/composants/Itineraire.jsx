import { useEffect, useRef, useState } from 'react'
import { useContenu, useTextes } from '../contexte.js'

// La ligne se remplit et l'avion avance au fil du défilement ; chaque escale s'allume quand il l'atteint
const calme = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Itineraire() {
  const { etapes: ETAPES } = useContenu()
  const T = useTextes()
  const ligne = useRef(null)
  const [p, setP] = useState(calme ? 1 : 0)

  useEffect(() => {
    if (calme) return
    let id = 0
    const calculer = () => {
      id = 0
      const r = ligne.current.getBoundingClientRect()
      const v = (innerHeight * 0.72 - r.top) / (r.height * 0.85)
      setP(Math.min(1, Math.max(0, v)))
    }
    const demander = () => { if (!id) id = requestAnimationFrame(calculer) }
    addEventListener('scroll', demander, { passive: true })
    addEventListener('resize', demander)
    id = requestAnimationFrame(calculer)
    return () => { removeEventListener('scroll', demander); removeEventListener('resize', demander); cancelAnimationFrame(id) }
  }, [])

  const n = ETAPES.length
  return (
    <section id="parcours">
      <div className="wrap">
        <div className="titre"><p className="note rv">{T.parcoursNote}</p><h2 className="rv">{T.parcoursTitre}</h2></div>
        <div className="escales" ref={ligne} style={{ '--p': p }}>
          <span className="trace" aria-hidden="true"></span>
          <i className="fa-solid fa-plane avionTrace" aria-hidden="true"></i>
          {ETAPES.map((e, i) => (
            <div className={'escale' + (e.fin ? ' fin' : '') + (p >= i / (n - 1) - 0.02 ? ' atteint' : '')} key={i + e.titre}>
              <div className="pastille"><i className={'fa-solid ' + e.icone} aria-hidden="true"></i></div>
              <div className="carte"><p className="quand">{e.quand}</p><h3>{e.titre}</h3><p>{e.texte}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
