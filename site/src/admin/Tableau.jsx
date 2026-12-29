import { useEffect, useState } from 'react'
import { SCHEMAS } from '../../../lib/schemas.js'
import Drapeau from './Drapeau.jsx'
import Courbe from './Courbe.jsx'
import { remplir } from './jours.js'
import { nomPays } from './pays.js'

const dateLisible = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

export default function Tableau({ contenu, moi, aller }) {
  const [stats, setStats] = useState(null)
  useEffect(() => {
    let actif = true
    fetch('/api/admin/visiteurs?jours=30').then((r) => (r.ok ? r.json() : null)).then((d) => { if (actif) setStats(d || false) }).catch(() => actif && setStats(false))
    return () => { actif = false }
  }, [])

  const jours = stats ? remplir(stats.parJour) : []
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
