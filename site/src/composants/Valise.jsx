import { useEffect, useMemo, useRef, useState } from 'react'
import { useContenu, useTextes } from '../contexte.js'

// Fond de la section : la couleur de la touche, très éclaircie
const pastel = (h) => { const ok = /^#[0-9a-f]{6}$/i.test(h || ''); const n = ok ? parseInt(h.slice(1), 16) : 0x2b4f86; return [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * 0.78)) }

export default function Valise() {
  const { savoirs: SAVOIRS } = useContenu()
  const T = useTextes()
  const N = Math.max(1, SAVOIRS.length)
  const FONDS = useMemo(() => SAVOIRS.map((s) => pastel(s.couleur)), [SAVOIRS])
  const cle3d = SAVOIRS.map((s) => (s.icone || '') + (s.couleur || '')).join('|')
  const section = useRef(null)
  const piste = useRef(null)
  const toile = useRef(null)
  const tours = useRef(Array(12).fill(0))
  // x : position affichée (sans fin, elle peut dépasser N ou être négative), cible : touche visée
  const etat = useRef({ x: 0, cible: 0, drag: null, anim: 0 })
  const [ici, setIci] = useState(0)

  const tour = (v) => ((v % N) + N) % N
  const position = () => etat.current.x
  const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches

  // Couleur du fond et touche affichée, recalculées à chaque image pendant un mouvement
  const peindre = () => {
    const x = tour(etat.current.x), i = Math.floor(x) % N, j = (i + 1) % N, f = x - Math.floor(x)
    const A = FONDS[i], B = FONDS[j] || A
    if (A && section.current) section.current.style.background = `rgb(${A.map((v, k) => Math.round(v + (B[k] - v) * f))})`
    setIci(tour(Math.round(etat.current.x)))
  }
  const peindreRef = useRef(peindre)
  useEffect(() => { peindreRef.current = peindre })

  const animer = () => {
    const e = etat.current
    if (e.anim) return
    const pas = () => {
      const w = piste.current?.clientWidth || 1
      const but = e.drag ? e.drag.base - (e.drag.dx / w) * 1.2 : e.cible
      e.x = calme() ? but : e.x + (but - e.x) * 0.16
      if (!e.drag && Math.abs(but - e.x) < 0.0005) e.x = but
      peindreRef.current()
      e.anim = e.drag || e.x !== but ? requestAnimationFrame(pas) : 0
    }
    e.anim = requestAnimationFrame(pas)
  }
  const aller = (d) => { etat.current.cible = Math.round(etat.current.cible) + d; animer() }
  const tourner = () => { tours.current[tour(Math.round(etat.current.x))] += Math.PI * 2 }

  useEffect(() => {
    const e = etat.current
    const id = requestAnimationFrame(() => peindreRef.current())
    return () => { cancelAnimationFrame(id); cancelAnimationFrame(e.anim); e.anim = 0 }
  }, [N, FONDS])

  // Glisser au doigt ou à la souris : à la fin on repart au début, sans jamais s'arrêter
  useEffect(() => {
    const p = piste.current, e = etat.current
    const bas = (ev) => {
      if (ev.button > 0) return
      e.drag = { x0: ev.clientX, y0: ev.clientY, dx: 0, base: e.cible, bouge: false, id: ev.pointerId }
      animer()
    }
    const bouge = (ev) => {
      const g = e.drag
      if (!g || ev.pointerId !== g.id) return
      g.dx = ev.clientX - g.x0
      if (!g.bouge && Math.abs(g.dx) > 6 && Math.abs(g.dx) > Math.abs(ev.clientY - g.y0)) { g.bouge = true; p.classList.add('drag'); p.setPointerCapture?.(ev.pointerId) }
      if (!g.bouge) g.dx = 0
    }
    const haut = (ev) => {
      const g = e.drag
      if (!g || ev.pointerId !== g.id) return
      e.drag = null
      p.classList.remove('drag')
      if (g.bouge) {
        const w = p.clientWidth || 1, depl = (-g.dx / w) * 1.2
        const pas = Math.abs(depl) > 0.08 ? Math.sign(depl) * Math.max(1, Math.round(Math.abs(depl))) : 0
        e.cible = g.base + pas
      } else if (ev.type === 'pointerup') tourner()
      animer()
    }
    p.addEventListener('pointerdown', bas)
    addEventListener('pointermove', bouge)
    addEventListener('pointerup', haut)
    addEventListener('pointercancel', haut)
    return () => { p.removeEventListener('pointerdown', bas); removeEventListener('pointermove', bouge); removeEventListener('pointerup', haut); removeEventListener('pointercancel', haut) }
  }, [N]) // eslint-disable-line react-hooks/exhaustive-deps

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
      <div className="wrap tete"><h2>{T.valiseTitre}</h2><p>{T.valiseAide}</p></div>
      <div className="scene">
        <div id="piste" ref={piste} tabIndex="0" role="group" aria-roledescription="carrousel" aria-label="Savoir-faire : flèches gauche et droite pour changer"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); aller(e.key === 'ArrowRight' ? 1 : -1) }
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tourner() }
          }}></div>
        <canvas id="touches" ref={toile} aria-hidden="true"></canvas>
      </div>
      <div className="wrap">
        <h3 id="nom-touche" key={ici}>{SAVOIRS[ici]?.nom}</h3>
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
