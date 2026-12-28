import { useState } from 'react'
import { useContenu } from '../contexte.js'
import { useVu } from '../outils/useVu.js'

const ANGLES = [-6, 4, -3, 7, -5, 3, -7, 5, -2, 6, -4, 2]

// Une valise ouverte remplie d'autocollants : un clic sur un autocollant montre ce qu'il contient
export default function Valise() {
  const { savoirs } = useContenu()
  const [ici, setIci] = useState(0)
  const [ref, vu] = useVu(0.25)
  const choisi = savoirs[Math.min(ici, savoirs.length - 1)] || {}
  const outils = String(choisi.outils || '').split('·').map((o) => o.trim()).filter(Boolean)

  return (
    <section id="savoir" aria-label="Ce que je sais faire">
      <div className="wrap">
        <div className="titre"><p className="note rv">dans ma valise</p><h2 className="rv">Ce que je sais faire</h2><p className="rv">Clique sur un autocollant pour voir ce qu'il y a dedans.</p></div>
        <div className="voyage-valise">
          <div ref={ref} className={'valise' + (vu ? ' vu' : '')}>
            <div className="couvercle" aria-hidden="true">
              <span className="etiquette"><b>NDJ</b><i className="fa-solid fa-plane"></i><b>SAF</b></span>
              <span className="sangle g"></span><span className="sangle d"></span>
            </div>
            <div className="coffre">
              <span className="poignee" aria-hidden="true"></span>
              <div className="autocollants" role="tablist" aria-label="Compétences">
                {savoirs.map((s, i) => (
                  <button key={i + s.nom} role="tab" aria-selected={i === ici} className={'autocollant' + (i === ici ? ' choisi' : '')}
                    style={{ '--c': s.couleur || '#2b4f86', '--r': ANGLES[i % ANGLES.length] + 'deg', '--i': i }} onClick={() => setIci(i)}>
                    <i className={'fa-solid ' + (s.icone || 'fa-star')} aria-hidden="true"></i>
                    <span>{s.nom}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="detail-savoir" role="tabpanel" aria-live="polite" key={ici} style={{ '--c': choisi.couleur || '#2b4f86' }}>
            <span className="grand-ico"><i className={'fa-solid ' + (choisi.icone || 'fa-star')} aria-hidden="true"></i></span>
            <h3>{choisi.nom}</h3>
            <p>{choisi.texte}</p>
            {outils.length > 0 && <ul className="puces">{outils.map((o) => <li key={o}>{o}</li>)}</ul>}
            <div className="nav-savoir">
              <button aria-label="Compétence précédente" onClick={() => setIci((ici - 1 + savoirs.length) % savoirs.length)}><i className="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
              <span>{ici + 1} / {savoirs.length}</span>
              <button aria-label="Compétence suivante" onClick={() => setIci((ici + 1) % savoirs.length)}><i className="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
