import { useEffect, useState } from 'react'
import { SCHEMAS } from '../../../lib/schemas.js'
import Drapeau from './Drapeau.jsx'
import { nomPays } from './pays.js'

const dateCourte = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
const dateLisible = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

// Les 30 derniers jours, jour par jour (les jours sans visite valent 0)
function trenteJours(parJour) {
  const m = Object.fromEntries(parJour.map((j) => [j.jour, j.nombre]))
  return Array.from({ length: 30 }, (_, k) => {
    const d = new Date(Date.now() - (29 - k) * 864e5).toISOString().slice(0, 10)
    return { jour: d, nombre: m[d] || 0 }
  })
}

function Courbe({ jours }) {
  const max = Math.max(1, ...jours.map((j) => j.nombre))
  const W = 600, H = 150, l = W / jours.length
  return (
    <svg className="courbe" viewBox={`0 0 ${W} ${H + 22}`} role="img" aria-label="Visites par jour sur 30 jours">
      {[0.5, 1].map((f) => <line key={f} x1="0" x2={W} y1={H - H * f} y2={H - H * f} className="grille-ligne" />)}
      {jours.map((j, k) => {
        const h = Math.max(j.nombre ? 4 : 1.5, (j.nombre / max) * (H - 8))
        return <rect key={j.jour} x={k * l + l * 0.18} y={H - h} width={l * 0.64} height={h} rx="3" className={j.nombre ? 'barre-jour' : 'barre-vide'}><title>{dateCourte(j.jour)} : {j.nombre} visite{j.nombre > 1 ? 's' : ''}</title></rect>
      })}
      <text x="0" y={H + 17} className="axe">{dateCourte(jours[0].jour)}</text>
      <text x={W} y={H + 17} className="axe" textAnchor="end">aujourd'hui</text>
      <text x={W} y="12" className="axe" textAnchor="end">{max} max</text>
    </svg>
  )
}

export default function Tableau({ contenu, moi, aller }) {
  const [stats, setStats] = useState(null)
  useEffect(() => {
    let actif = true
    fetch('/api/admin/visiteurs?jours=30').then((r) => (r.ok ? r.json() : null)).then((d) => { if (actif) setStats(d || false) }).catch(() => actif && setStats(false))
    return () => { actif = false }
  }, [])

  const jours = stats ? trenteJours(stats.parJour) : []
  const semaine = jours.slice(-7).reduce((a, j) => a + j.nombre, 0)
  const avant = jours.slice(-14, -7).reduce((a, j) => a + j.nombre, 0)
  const evolution = avant ? Math.round(((semaine - avant) / avant) * 100) : null
  const aujourdhui = jours.at(-1)?.nombre || 0
  const projets = contenu.projets || []
  const sansImage = projets.filter((p) => !p.image).length
  const fichiers = contenu.fichiers || {}
  const modifs = Object.entries(moi.modifs || {}).filter(([k]) => SCHEMAS[k]).sort((a, b) => b[1].maj.localeCompare(a[1].maj)).slice(0, 5)

  const taches = [
    sansImage && { ico: 'fa-image', texte: `${sansImage} projet${sansImage > 1 ? 's' : ''} sans image`, aller: 'projets' },
    !fichiers.cv && { ico: 'fa-file-pdf', texte: 'CV d\'origine affiché : envoie ta dernière version', aller: 'fichiers' },
    stats && stats.contacts.length > 0 && { ico: 'fa-envelope', texte: `${stats.contacts.length} message${stats.contacts.length > 1 ? 's' : ''} à traiter`, aller: 'visiteurs' },
  ].filter(Boolean)

  return (
    <div className="tableau">
      <div className="tuiles quatre">
        <button className="tuile" onClick={() => aller('visiteurs')}><span className="ico bleu"><i className="fa-solid fa-chart-column" aria-hidden="true"></i></span><b>{stats ? aujourdhui : '…'}</b><span>visites aujourd'hui</span></button>
        <button className="tuile" onClick={() => aller('visiteurs')}><span className="ico vert"><i className="fa-solid fa-calendar-week" aria-hidden="true"></i></span><b>{stats ? semaine : '…'}</b><span>sur 7 jours{evolution !== null && <em className={evolution >= 0 ? 'hausse' : 'baisse'}> {evolution >= 0 ? '+' : ''}{evolution} %</em>}</span></button>
        <button className="tuile" onClick={() => aller('visiteurs')}><span className="ico orange"><i className="fa-solid fa-envelope-open-text" aria-hidden="true"></i></span><b>{stats ? stats.contacts.length : '…'}</b><span>messages reçus</span></button>
        <button className="tuile" onClick={() => aller('projets')}><span className="ico jaune"><i className="fa-solid fa-folder-open" aria-hidden="true"></i></span><b>{projets.length}</b><span>projets publiés</span></button>
      </div>

      <div className="deux-colonnes">
        <section className="carte-admin large">
          <h2><i className="fa-solid fa-chart-line" aria-hidden="true"></i>Visites des 30 derniers jours<span className="total">{stats ? stats.total : '…'} au total</span></h2>
          {stats === false && <p className="vide">Statistiques indisponibles pour le moment.</p>}
          {stats && <Courbe jours={jours} />}
        </section>
        <section className="carte-admin">
          <h2><i className="fa-solid fa-flag" aria-hidden="true"></i>Pays principaux</h2>
          {stats && stats.pays.length === 0 && <p className="vide">Pas encore de visites.</p>}
          <ol className="top">
            {stats && stats.pays.slice(0, 5).map((p) => (
              <li key={p.pays}><Drapeau code={p.pays} /><span>{nomPays(p.pays)}</span><b>{p.nombre}</b></li>
            ))}
          </ol>
          {stats && stats.pays.length > 0 && <button className="lien-plus" onClick={() => aller('visiteurs')}>Voir le détail par région<i className="fa-solid fa-arrow-right" aria-hidden="true"></i></button>}
        </section>
      </div>

      <div className="deux-colonnes">
        <section className="carte-admin">
          <h2><i className="fa-solid fa-list-check" aria-hidden="true"></i>À faire</h2>
          {taches.length === 0 ? <p className="vide"><i className="fa-solid fa-circle-check" aria-hidden="true"></i> Tout est à jour.</p> : (
            <ul className="taches">{taches.map((t) => <li key={t.texte}><button onClick={() => aller(t.aller)}><i className={'fa-solid ' + t.ico} aria-hidden="true"></i>{t.texte}<i className="fa-solid fa-chevron-right" aria-hidden="true"></i></button></li>)}</ul>
          )}
        </section>
        <section className="carte-admin">
          <h2><i className="fa-solid fa-clock-rotate-left" aria-hidden="true"></i>Dernières modifications</h2>
          {modifs.length === 0 ? <p className="vide">Le site affiche encore les textes d'origine.</p> : (
            <ul className="modifs">{modifs.map(([k, m]) => <li key={k}><button onClick={() => aller(k)}><b>{SCHEMAS[k].titre}</b><span>{dateLisible(m.maj)}</span></button></li>)}</ul>
          )}
        </section>
      </div>

      <section className="carte-admin">
        <h2><i className="fa-solid fa-bolt" aria-hidden="true"></i>Raccourcis</h2>
        <div className="raccourcis">
          <button onClick={() => aller('projets')}><i className="fa-solid fa-plus" aria-hidden="true"></i>Ajouter un projet</button>
          <button onClick={() => aller('fichiers')}><i className="fa-solid fa-file-arrow-up" aria-hidden="true"></i>Changer le CV ou la photo</button>
          <button onClick={() => aller('textes')}><i className="fa-solid fa-font" aria-hidden="true"></i>Modifier les textes</button>
          <button onClick={() => aller('savoirs')}><i className="fa-solid fa-cube" aria-hidden="true"></i>Modifier les touches 3D</button>
          <a href="/" target="_blank" rel="noopener"><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>Ouvrir le site</a>
        </div>
      </section>
    </div>
  )
}
