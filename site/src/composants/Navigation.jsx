import { useEffect, useRef, useState } from 'react'
import { useContenu } from '../contexte.js'
import { allerVers } from '../outils/interactions.js'

const SECTIONS = ['parcours', 'projets', 'yummadev', 'contact']
const MENU = [
  { filtre: 'tous', icone: 'fa-plane-departure', texte: 'Tous les projets' },
  { filtre: 'securite', icone: 'fa-shield-halved', texte: 'Sécurité et réseaux' },
  { filtre: 'web', icone: 'fa-code', texte: 'Applications web' },
]

export default function Navigation({ choisirFiltre }) {
  const { profil: PROFIL } = useContenu()
  const [ouvert, setOuvert] = useState(false)
  const [cache, setCache] = useState(false)
  const [compact, setCompact] = useState(false)
  const [actif, setActif] = useState(null)
  const [place, setPlace] = useState({ top: 0, left: 0 })
  const bouton = useRef(null)
  const menu = useRef(null)

  // Barre collante : se cache en descendant, revient en remontant
  useEffect(() => {
    let avant = scrollY
    const surDefilement = () => {
      const y = scrollY
      setCompact(y > 30)
      setCache(y > avant && y > innerHeight * 0.7)
      avant = y
      let ici = null
      SECTIONS.forEach((id) => { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < innerHeight * 0.45) ici = id })
      setActif(ici)
    }
    addEventListener('scroll', surDefilement, { passive: true })
    return () => removeEventListener('scroll', surDefilement)
  }, [])

  // Menu déroulant : fermeture au clic dehors ou avec Échap
  useEffect(() => {
    if (!ouvert) return
    const dehors = (e) => { if (!menu.current?.contains(e.target) && !bouton.current?.contains(e.target)) setOuvert(false) }
    const echap = (e) => { if (e.key === 'Escape') { setOuvert(false); bouton.current?.focus() } }
    document.addEventListener('click', dehors)
    addEventListener('keydown', echap)
    return () => { document.removeEventListener('click', dehors); removeEventListener('keydown', echap) }
  }, [ouvert])

  const ouvrir = () => {
    const r = bouton.current.getBoundingClientRect()
    setPlace({ top: r.bottom + 10, left: Math.max(10, Math.min(innerWidth - 250, r.left + r.width / 2 - 120)) })
    setOuvert(true)
  }
  const sourisFine = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches
  const quitter = (e) => { if (!menu.current?.contains(e.relatedTarget) && !bouton.current?.contains(e.relatedTarget)) setOuvert(false) }
  const choisir = (f) => { choisirFiltre(f); setOuvert(false); allerVers('projets') }

  return (
    <>
      <nav aria-label="Navigation" className={[cache && !ouvert ? 'cache' : '', compact ? 'compact' : ''].join(' ')}>
        <a className="logo" href="#accueil">{PROFIL.prenom}</a>
        <a href="#parcours" className={'masque' + (actif === 'parcours' ? ' actif' : '')}>Parcours</a>
        <button ref={bouton} aria-haspopup="true" aria-expanded={ouvert} aria-controls="menu" className={actif === 'projets' ? 'actif' : ''}
          onClick={() => (ouvert ? setOuvert(false) : ouvrir())} onMouseEnter={sourisFine ? ouvrir : undefined} onMouseLeave={sourisFine ? quitter : undefined}>
          Projets <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
        </button>
        <a href="#yummadev" className={'masque' + (actif === 'yummadev' ? ' actif' : '')}>YümmaDev</a>
        <a href="#contact" className={actif === 'contact' ? 'actif' : ''}>Contact</a>
        <a className="cv" href={PROFIL.cv} download="CV-Saleh-Mahamat-Saleh.pdf"><i className="fa-solid fa-download" aria-hidden="true"></i>CV</a>
      </nav>
      <div id="menu" ref={menu} role="menu" aria-label="Projets" className={ouvert ? 'ouvert' : ''} style={place} onMouseLeave={sourisFine ? quitter : undefined}>
        {MENU.map((m) => (
          <a key={m.filtre} role="menuitem" href="#projets" onClick={(e) => { e.preventDefault(); e.stopPropagation(); choisir(m.filtre) }}>
            <i className={'fa-solid ' + m.icone} aria-hidden="true"></i>{m.texte}
          </a>
        ))}
        <a role="menuitem" href="#yummadev" onClick={() => setOuvert(false)}><i className="fa-solid fa-video" aria-hidden="true"></i>Vidéos YümmaDev</a>
      </div>
    </>
  )
}
