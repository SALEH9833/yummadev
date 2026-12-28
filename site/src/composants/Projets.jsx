import { useEffect, useRef, useState } from 'react'
import { useContenu } from '../contexte.js'
import Ecrit from './Ecrit.jsx'

const PALETTE = [['#d6eea0', '#2e2118', '#6f9a3a'], ['#c3d4ea', '#1d3a66', '#2b4f86'], ['#ecdcc4', '#5b3a1c', '#b4601f'], ['#e2c8a6', '#4a2c12', '#8a5600'], ['#e3f2c6', '#3f5a1a', '#86b052'], ['#b9cde6', '#1d3a66', '#2b4f86']]
const ANGLES = ['-1.5deg', '1.2deg', '-0.8deg', '1.6deg']
const FILTRES = [['tous', 'Tous'], ['securite', 'Sécurité et réseaux'], ['web', 'Applications web']]
const calme = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const lien = (p) => 'https://github.com/SALEH9833/' + p.depot

function Panneau({ p, i }) {
  const [panneau, encre, ecran] = PALETTE[i % PALETTE.length]
  return (
    <div className="panneau" style={{ background: panneau }}>
      {p.enLigne && <span className="enligne">EN LIGNE</span>}
      <p className="nom" style={{ color: encre }}>{p.nom}</p>
      <p className="acc" style={{ color: encre }}>{p.accroche}</p>
      <div className="appareil" style={{ rotate: ANGLES[i % 4] }}>
        <div className="ecran">
          <div className="haut" style={{ background: ecran }}>
            <svg viewBox="0 0 80 60" width="62" height="46" aria-hidden="true" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d={p.icone} /></svg>
          </div>
          <div className="lignes">
            <span style={{ width: '80%', height: 7, background: '#2e2118', opacity: 0.8 }}></span>
            <span style={{ width: '60%' }}></span>
            <span style={{ height: 28, borderRadius: 7, background: panneau }}></span>
            <span style={{ width: '70%' }}></span>
            <span style={{ width: '55%', height: 22, borderRadius: 99, background: ecran }}></span>
          </div>
        </div>
      </div>
      <span className="chiffre" aria-hidden="true">{i + 1}</span>
    </div>
  )
}

// Les projets tournent en cercle en 3D : on glisse, on clique sur les flèches ou sur un panneau pour l'amener devant
function Carrousel({ liste }) {
  const n = liste.length
  const pas = 360 / Math.max(n, 1)
  const [angle, setAngle] = useState(0)
  const [largeur, setLargeur] = useState(() => (typeof innerWidth !== 'undefined' && innerWidth < 600 ? 180 : 240))
  const scene = useRef(null)
  const glisse = useRef(null)
  const pause = useRef(false)

  // Taille des panneaux selon l'écran
  useEffect(() => {
    const f = () => setLargeur(innerWidth < 600 ? 180 : 240)
    addEventListener('resize', f)
    return () => removeEventListener('resize', f)
  }, [])

  // Rotation lente tant que personne ne touche au carrousel et qu'il est à l'écran
  useEffect(() => {
    if (calme || n < 2) return
    let id = 0, visible = false, avant = 0
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(scene.current)
    const tour = (t) => {
      if (visible && !pause.current && !glisse.current) setAngle((a) => a - (t - (avant || t)) * 0.006)
      avant = t
      id = requestAnimationFrame(tour)
    }
    id = requestAnimationFrame(tour)
    return () => { cancelAnimationFrame(id); io.disconnect() }
  }, [n])

  const rayon = Math.max(largeur * 1.1, (largeur / 2 + 16) / Math.tan(Math.PI / Math.max(n, 3)))
  const devant = ((Math.round(-angle / pas) % n) + n) % n
  const aller = (i) => { pause.current = true; setAngle((a) => { const cible = -i * pas; const d = ((cible - a) % 360 + 540) % 360 - 180; return a + d }) }
  const tourner = (d) => { pause.current = true; setAngle((a) => Math.round(a / pas) * pas - d * pas) }

  const bas = (e) => { glisse.current = { x: e.clientX, a: angle, bouge: false }; e.currentTarget.setPointerCapture?.(e.pointerId) }
  const bouge = (e) => {
    const g = glisse.current
    if (!g) return
    const dx = e.clientX - g.x
    if (Math.abs(dx) > 5) g.bouge = true
    setAngle(g.a + dx * (innerWidth < 600 ? 0.5 : 0.3))
  }
  const haut = () => {
    const g = glisse.current
    glisse.current = null
    if (g?.bouge) { pause.current = true; setAngle((a) => Math.round(a / pas) * pas) }
    setTimeout(() => { if (g) g.bouge = false }, 0)
    scene.current.dataset.glisse = g?.bouge ? '1' : ''
  }

  const p = liste[devant]
  return (
    <div className="carrousel">
      <div className="scene3d" ref={scene} style={{ '--l': largeur + 'px', height: largeur * 1.75 + 60 + 'px' }}
        onPointerDown={bas} onPointerMove={bouge} onPointerUp={haut} onPointerCancel={haut}
        onMouseEnter={() => { pause.current = true }} onMouseLeave={() => { pause.current = false }}>
        <div className="anneau" style={{ transform: `translateZ(${-rayon}px) rotateY(${angle}deg)` }}>
          {liste.map((x, i) => {
            const rel = ((i * pas + angle) % 360 + 540) % 360 - 180
            const face = Math.cos((rel * Math.PI) / 180)
            return (
              <a key={i + x.nom} className={'carte3d' + (i === devant ? ' devant' : '')} href={lien(x)}
                tabIndex={i === devant ? 0 : -1} aria-hidden={i !== devant}
                style={{ transform: `rotateY(${i * pas}deg) translateZ(${rayon}px)`, opacity: 0.25 + 0.75 * Math.max(0, face) }}
                onClick={(e) => { if (scene.current.dataset.glisse === '1' || i !== devant) { e.preventDefault(); scene.current.dataset.glisse = ''; if (i !== devant) aller(i) } }}>
                <Panneau p={x} i={i} />
              </a>
            )
          })}
        </div>
        <div className="sol" aria-hidden="true"></div>
      </div>
      <div className="commande3d">
        <button aria-label="Projet précédent" onClick={() => tourner(-1)}><i className="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
        <div className="fiche" aria-live="polite">
          <h3>{p?.nom}</h3>
          <p>{p?.texte}</p>
          <p className="outils">{p?.outils}</p>
          {p && <a className="btn clair aimant" href={lien(p)}><i className="fa-brands fa-github" aria-hidden="true"></i>Voir le code</a>}
        </div>
        <button aria-label="Projet suivant" onClick={() => tourner(1)}><i className="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
      </div>
      <p className="compteur">{devant + 1} / {n} · glisse pour faire tourner</p>
    </div>
  )
}

export default function Projets({ filtre, choisirFiltre }) {
  const { projets: PROJETS } = useContenu()
  const [vue, setVue] = useState(calme ? 'grille' : 'carrousel')
  const liste = PROJETS.filter((p) => filtre === 'tous' || p.categorie === filtre)
  return (
    <section id="projets">
      <div className="wrap">
        <div className="titre">
          <p className="note rv">mes projets</p>
          <h2><Ecrit>Rapporté du voyage</Ecrit></h2>
          <p className="rv">{PROJETS.length} projets publics, du réseau au web. <a href="https://github.com/SALEH9833">La suite est sur GitHub.</a></p>
        </div>
        <div className="barre-projets rv">
          <div className="filtres" role="group" aria-label="Filtrer les projets">
            {FILTRES.map(([f, nom]) => <button key={f} aria-pressed={filtre === f} onClick={() => choisirFiltre(f)}>{nom}</button>)}
          </div>
          <div className="filtres" role="group" aria-label="Affichage">
            <button aria-pressed={vue === 'carrousel'} onClick={() => setVue('carrousel')}><i className="fa-solid fa-cube" aria-hidden="true"></i> 3D</button>
            <button aria-pressed={vue === 'grille'} onClick={() => setVue('grille')}><i className="fa-solid fa-table-cells-large" aria-hidden="true"></i> Grille</button>
          </div>
        </div>
        {vue === 'carrousel' && liste.length > 0 ? <Carrousel key={filtre + liste.length} liste={liste} /> : (
          <div className="grille">
            {liste.map((p, i) => (
              <a key={i + p.nom} className="projet" href={lien(p)}>
                <Panneau p={p} i={i} />
                <h3>{p.nom}</h3>
                <p className="texte">{p.texte}</p>
                <p className="outils">{p.outils} · GitHub ↗</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
