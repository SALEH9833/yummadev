import { useEffect, useMemo, useRef, useState } from 'react'
import { useContenu } from '../contexte.js'

const borne = (x, a, b) => Math.min(b, Math.max(a, x))
// Fond de la section : la couleur de la touche, très éclaircie
const pastel = (h) => { const ok = /^#[0-9a-f]{6}$/i.test(h || ''); const n = ok ? parseInt(h.slice(1), 16) : 0x2b4f86; return [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * 0.78)) }

export default function Valise() {
  const { savoirs: SAVOIRS } = useContenu()
  const N = Math.max(1, SAVOIRS.length)
  const FONDS = useMemo(() => SAVOIRS.map((s) => pastel(s.couleur)), [SAVOIRS])
  const cle3d = SAVOIRS.map((s) => (s.icone || '') + (s.couleur || '')).join('|')
  const section = useRef(null)
  const piste = useRef(null)
  const toile = useRef(null)
  const tours = useRef(Array(12).fill(0))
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
      const x = borne(position(), 0, n - 1)
      if (n < 2 || !FONDS[1]) { if (FONDS[0]) section.current.style.background = `rgb(${FONDS[0]})`; setIci(0); return }
      const i = Math.min(n - 2, x | 0), f = x - i
      section.current.style.background = `rgb(${FONDS[i].map((v, k) => Math.round(v + (FONDS[i + 1][k] - v) * f))})`
      setIci(Math.round(x))
    }
    p.addEventListener('scroll', peindre, { passive: true })
    const id = requestAnimationFrame(peindre)
    return () => { p.removeEventListener('scroll', peindre); cancelAnimationFrame(id) }
  }, [N, FONDS])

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
  }, [N])

  // Les touches 3D, chargées seulement quand la valise approche de l'écran (refaites si les compétences changent)
  const savoirsRef = useRef(SAVOIRS)
  useEffect(() => { savoirsRef.current = SAVOIRS }, [SAVOIRS])
  useEffect(() => {
    let arreter = null, fini = false
    const io = new IntersectionObserver(async (e) => {
      if (!e[0].isIntersecting) return
      io.disconnect()
      try {
        const { demarrerTouches } = await import('../outils/touches3d.js')
        if (fini) return
        const stop = await demarrerTouches({ toile: toile.current, section: section.current, position, tours: tours.current, touches: savoirsRef.current.slice(0, 12) })
        if (fini) stop(); else arreter = stop
      } catch (err) {
        console.error(err)
        if (toile.current) toile.current.style.display = 'none'
      }
    }, { rootMargin: '400px' })
    io.observe(section.current)
    return () => { fini = true; io.disconnect(); arreter?.() }
  }, [cle3d])

  return (
    <section id="savoir" ref={section} aria-label="Ce que je sais faire">
      <div className="wrap tete"><p className="note">dans ma valise</p><h2>Ce que je sais faire</h2><p>glisse ou tape sur une touche</p></div>
      <div className="scene">
        <div id="piste" ref={piste} tabIndex="0" aria-label="Carrousel des savoir-faire"
          onKeyDown={(e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); aller(e.key === 'ArrowRight' ? 1 : -1) } }}
          onClick={() => { if (!piste.current.classList.contains('drag')) tourner() }}>
          {SAVOIRS.map((s, i) => <article key={i + s.nom}><h3>{s.nom}</h3></article>)}
        </div>
        <canvas id="touches" ref={toile} aria-hidden="true"></canvas>
      </div>
      <div className="wrap">
        <div id="desc" aria-live="polite">
          <p>{SAVOIRS[ici]?.texte}</p>
          {SAVOIRS[ici]?.outils && <ul className="puces">{String(SAVOIRS[ici].outils).split('·').map((o) => o.trim()).filter(Boolean).map((o) => <li key={o}>{o}</li>)}</ul>}
        </div>
        <div id="ctl">
          <button aria-label="Précédent" onClick={() => aller(-1)}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button>
          <button onClick={tourner}>Faire tourner</button>
          <button aria-label="Suivant" onClick={() => aller(1)}><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  )
}
