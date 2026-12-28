import { useEffect, useRef, useState } from 'react'
import { useContenu } from '../contexte.js'

const FONDS = ['#d9f0b4', '#ffd8c4', '#c9dcf2', '#ffe9a8', '#e0d8f7', '#ffd3e2'].map((h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)))
const borne = (x, a, b) => Math.min(b, Math.max(a, x))
const N = 6 // six touches 3D, toujours

export default function Valise() {
  const { savoirs: SAVOIRS } = useContenu()
  const section = useRef(null)
  const piste = useRef(null)
  const toile = useRef(null)
  const tours = useRef(Array(N).fill(0))
  const [ici, setIci] = useState(0)

  const position = () => { const p = piste.current; return p ? p.scrollLeft / (p.clientWidth || 1) : 0 }
  const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const aller = (d) => {
    const n = N, p = piste.current
    const i = (Math.round(position()) + d + n) % n
    p.scrollTo({ left: i * p.clientWidth, behavior: calme() ? 'auto' : 'smooth' })
  }
  const tourner = () => { tours.current[borne(Math.round(position()), 0, N - 1)] += Math.PI * 2 }

  // Couleur du fond et texte selon la touche affichée
  useEffect(() => {
    const p = piste.current, n = N
    const peindre = () => {
      const x = borne(position(), 0, n - 1), i = Math.min(n - 2, x | 0), f = x - i
      section.current.style.background = `rgb(${FONDS[i].map((v, k) => Math.round(v + (FONDS[i + 1][k] - v) * f))})`
      setIci(Math.round(x))
    }
    p.addEventListener('scroll', peindre, { passive: true })
    peindre()
    return () => p.removeEventListener('scroll', peindre)
  }, [])

  // Glisser à la souris
  useEffect(() => {
    const p = piste.current
    let g = null
    const bas = (e) => { if (e.pointerType === 'mouse') g = { x: e.clientX, s: p.scrollLeft, m: false } }
    const bouge = (e) => { if (!g) return; const d = e.clientX - g.x; if (Math.abs(d) > 4) { g.m = true; p.classList.add('drag'); p.scrollLeft = g.s - d * 1.3 } }
    const haut = () => {
      if (!g) return
      const w = p.clientWidth, i0 = Math.round(g.s / w), d = p.scrollLeft - g.s
      if (g.m) {
        const i = borne(i0 + (Math.abs(d) > w * 0.1 ? Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / w)) : 0), 0, N - 1)
        p.scrollTo({ left: i * w, behavior: 'smooth' })
        setTimeout(() => p.classList.remove('drag'), 500)
      }
      g = null
    }
    p.addEventListener('pointerdown', bas)
    addEventListener('pointermove', bouge)
    addEventListener('pointerup', haut)
    return () => { p.removeEventListener('pointerdown', bas); removeEventListener('pointermove', bouge); removeEventListener('pointerup', haut) }
  }, [])

  // Les touches 3D, chargées seulement quand la valise approche de l'écran
  useEffect(() => {
    let arreter = null, fini = false
    const io = new IntersectionObserver(async (e) => {
      if (!e[0].isIntersecting) return
      io.disconnect()
      try {
        const { demarrerTouches } = await import('../outils/touches3d.js')
        if (!fini) arreter = demarrerTouches({ toile: toile.current, section: section.current, position, tours: tours.current })
      } catch (err) {
        console.error(err)
        if (toile.current) toile.current.style.display = 'none'
      }
    }, { rootMargin: '400px' })
    io.observe(section.current)
    return () => { fini = true; io.disconnect(); arreter?.() }
  }, [])

  return (
    <section id="savoir" ref={section} aria-label="Ce que je sais faire">
      <div className="wrap tete"><p className="note">dans ma valise</p><h2>Ce que je sais faire</h2><p>glisse ou tape sur une touche</p></div>
      <div className="scene">
        <div id="piste" ref={piste} tabIndex="0" aria-label="Carrousel des savoir-faire"
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); aller(e.key === 'ArrowRight' ? 1 : -1) } }}
          onClick={() => { if (!piste.current.classList.contains('drag')) tourner() }}>
          {SAVOIRS.map((s) => <article key={s.nom}><h3>{s.nom}</h3></article>)}
        </div>
        <canvas id="touches" ref={toile} aria-hidden="true"></canvas>
      </div>
      <div className="wrap">
        <p id="desc" aria-live="polite">{SAVOIRS[ici]?.texte}</p>
        <div id="ctl">
          <button aria-label="Précédent" onClick={() => aller(-1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button onClick={tourner}>Faire tourner</button>
          <button aria-label="Suivant" onClick={() => aller(1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  )
}
