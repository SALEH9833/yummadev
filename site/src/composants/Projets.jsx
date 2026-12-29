import { useState } from 'react'
import { useContenu, useTextes } from '../contexte.js'
import Ecrit from './Ecrit.jsx'

const PALETTE = [['#d6eea0', '#2e2118', '#6f9a3a'], ['#c3d4ea', '#1d3a66', '#2b4f86'], ['#ecdcc4', '#5b3a1c', '#b4601f'], ['#e2c8a6', '#4a2c12', '#8a5600'], ['#e3f2c6', '#3f5a1a', '#86b052'], ['#b9cde6', '#1d3a66', '#2b4f86']]
const ANGLES = ['-1.5deg', '1.2deg', '-0.8deg', '1.6deg']
const FILTRES = [['tous', 'Tous'], ['securite', 'Sécurité et réseaux'], ['web', 'Applications web']]
const lien = (p) => 'https://github.com/SALEH9833/' + p.depot

function Panneau({ p, i }) {
  const [panneau, encre, ecran] = PALETTE[i % PALETTE.length]
  return (
    <div className="panneau" style={{ background: panneau }}>
      {p.enLigne && <span className="enligne">EN LIGNE</span>}
      <p className="nom" style={{ color: encre }}>{p.nom}</p>
      <p className="acc" style={{ color: encre }}>{p.accroche}</p>
      {p.image ? (
        <div className="capture" style={{ rotate: ANGLES[i % 4] }}><img src={p.image} alt={'Capture du projet ' + p.nom} loading="lazy" decoding="async" /></div>
      ) : (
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
      )}
      <span className="chiffre" aria-hidden="true">{i + 1}</span>
    </div>
  )
}

// Le haut de la carte : les technologies, puis les liens GitHub, En ligne et Partager
function Liens({ p }) {
  const [copie, setCopie] = useState(false)
  const adresse = p.live || lien(p)
  const partager = async () => {
    try {
      if (navigator.share) { await navigator.share({ title: p.nom, text: p.accroche, url: adresse }); return }
      await navigator.clipboard.writeText(adresse)
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    } catch { /* partage annulé */ }
  }
  return (
    <div className="haut-projet">
      <ul className="technos">{String(p.outils).split('·').map((o) => o.trim()).filter(Boolean).map((o) => <li key={o}>{o}</li>)}</ul>
      <div className="acces">
        <a href={lien(p)} target="_blank" rel="noopener"><i className="fa-brands fa-github" aria-hidden="true"></i>GitHub<i className="fa-solid fa-arrow-up-right-from-square fleche" aria-hidden="true"></i></a>
        {p.live && <a href={p.live} target="_blank" rel="noopener" className="live"><i className="fa-solid fa-globe" aria-hidden="true"></i>En ligne<i className="fa-solid fa-arrow-up-right-from-square fleche" aria-hidden="true"></i></a>}
        <button type="button" className="partager" onClick={partager} aria-label={(copie ? 'Lien copié : ' : 'Partager ') + p.nom} title={copie ? 'Lien copié' : 'Partager'}><i className={'fa-solid ' + (copie ? 'fa-check' : 'fa-share-nodes')} aria-hidden="true"></i></button>
      </div>
    </div>
  )
}

export default function Projets({ filtre, choisirFiltre }) {
  const { projets: PROJETS } = useContenu()
  const T = useTextes()
  const liste = PROJETS.filter((p) => filtre === 'tous' || p.categorie === filtre)
  return (
    <section id="projets">
      <div className="wrap">
        <div className="titre">
          <p className="note rv">{T.projetsNote}</p>
          <h2><Ecrit>{T.projetsTitre}</Ecrit></h2>
          <p className="rv">{PROJETS.length} {T.projetsIntro} <a href="https://github.com/SALEH9833">La suite est sur GitHub.</a></p>
        </div>
        <div className="filtres rv" role="group" aria-label="Filtrer les projets">
          {FILTRES.map(([f, nom]) => <button key={f} aria-pressed={filtre === f} onClick={() => choisirFiltre(f)}>{nom}</button>)}
        </div>
          <div className="grille">
            {liste.map((p, i) => (
              <article key={i + p.nom} className="projet">
                <Liens p={p} />
                <a href={p.live || lien(p)} target="_blank" rel="noopener" aria-label={p.nom}><Panneau p={p} i={i} /></a>
                <h3>{p.nom}</h3>
                <p className="texte">{p.texte}</p>
              </article>
            ))}
          </div>
      </div>
    </section>
  )
}
