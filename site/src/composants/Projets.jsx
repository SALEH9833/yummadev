import { useContenu } from '../contexte.js'
import Ecrit from './Ecrit.jsx'

const PALETTE = [['#d6eea0', '#2e2118', '#6f9a3a'], ['#c3d4ea', '#1d3a66', '#2b4f86'], ['#ecdcc4', '#5b3a1c', '#b4601f'], ['#e2c8a6', '#4a2c12', '#8a5600'], ['#e3f2c6', '#3f5a1a', '#86b052'], ['#b9cde6', '#1d3a66', '#2b4f86']]
const ANGLES = ['-1.5deg', '1.2deg', '-0.8deg', '1.6deg']
const FILTRES = [['tous', 'Tous'], ['securite', 'Sécurité et réseaux'], ['web', 'Applications web']]

export default function Projets({ filtre, choisirFiltre }) {
  const { projets: PROJETS } = useContenu()
  return (
    <section id="projets">
      <div className="wrap">
        <div className="titre">
          <p className="note rv">mes projets</p>
          <h2><Ecrit>Rapporté du voyage</Ecrit></h2>
          <p className="rv">Douze projets publics, du réseau au web. <a href="https://github.com/SALEH9833">La suite est sur GitHub.</a></p>
        </div>
        <div className="filtres rv" role="group" aria-label="Filtrer les projets">
          {FILTRES.map(([f, nom]) => <button key={f} aria-pressed={filtre === f} onClick={() => choisirFiltre(f)}>{nom}</button>)}
        </div>
        <div className="grille rv">
          {PROJETS.map((p, i) => {
            const [panneau, encre, ecran] = PALETTE[i % PALETTE.length]
            const visible = filtre === 'tous' || p.categorie === filtre
            return (
              <a key={i + p.nom} className={'projet' + (visible ? '' : ' cache')} href={'https://github.com/SALEH9833/' + p.depot}>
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
                <h3>{p.nom}</h3>
                <p className="texte">{p.texte}</p>
                <p className="outils">{p.outils} · GitHub ↗</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
