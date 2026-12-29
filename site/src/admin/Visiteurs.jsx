import { useEffect, useMemo, useState } from 'react'
import Drapeau from './Drapeau.jsx'
import { nomPays } from './pays.js'

const PERIODES = [[7, '7 jours'], [30, '30 jours'], [90, '3 mois'], [365, '1 an']]
const date = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

function Barres({ lignes, total, cle }) {
  if (lignes.length === 0) return <p className="vide">Pas encore de visites sur cette période.</p>
  const max = Math.max(...lignes.map((l) => l.nombre))
  return (
    <ul className="barres">
      {lignes.map((l) => (
        <li key={cle(l)}>
          <span className="lib"><Drapeau code={l.pays} /> {l.region ? `${l.region}, ${nomPays(l.pays)}` : nomPays(l.pays)}</span>
          <span className="jauge"><span style={{ width: `${(l.nombre / max) * 100}%` }}></span></span>
          <span className="val">{l.nombre}<small>{total ? ` · ${Math.round((l.nombre / total) * 100)} %` : ''}</small></span>
        </li>
      ))}
    </ul>
  )
}

export default function Visiteurs({ annoncer }) {
  const [jours, setJours] = useState(30)
  const [donnees, setDonnees] = useState(null)
  const [erreur, setErreur] = useState('')
  const [pays, setPays] = useState('')
  const [recherche, setRecherche] = useState('')

  useEffect(() => {
    let actif = true
    fetch('/api/admin/visiteurs?jours=' + jours)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error())))
      .then((d) => { if (actif) { setDonnees(d); setErreur('') } })
      .catch(() => { if (actif) setErreur('Impossible de charger les visiteurs.') })
    return () => { actif = false }
  }, [jours])

  const supprimer = async (c) => {
    if (!confirm(`Effacer le message de ${c.email} ? Son adresse sera supprimée définitivement.`)) return
    const r = await fetch('/api/admin/contact/' + c.id, { method: 'DELETE' })
    if (!r.ok) { annoncer('erreur', 'Suppression impossible.'); return }
    setDonnees((d) => ({ ...d, contacts: d.contacts.filter((x) => x.id !== c.id) }))
    annoncer('ok', 'Message et adresse effacés.')
  }

  const filtres = useMemo(() => {
    if (!donnees) return null
    const q = recherche.trim().toLowerCase()
    return {
      regions: donnees.regions.filter((r) => !pays || r.pays === pays),
      contacts: donnees.contacts.filter((c) => (!pays || c.pays === pays) && (!q || [c.nom, c.email, c.message, c.region].join(' ').toLowerCase().includes(q))),
    }
  }, [donnees, pays, recherche])

  if (erreur) return <p className="message erreur">{erreur}</p>
  if (!donnees) return <p className="vide">Chargement…</p>
  const lignesPays = donnees.pays
  const exporter = () => {
    const cel = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"'
    const lignes = [['Date', 'Nom', 'E-mail', 'Pays', 'Région', 'Message'], ...filtres.contacts.map((c) => [c.cree, c.nom, c.email, nomPays(c.pays), c.region, c.message])]
    const csv = '\ufeff' + lignes.map((l) => l.map(cel).join(';')).join('\r\n')
    const a = document.createElement('a')
    a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)
    a.download = 'messages-yummadev.csv'
    a.click()
  }

  return (
    <div className="visiteurs">
      <div className="barre-filtres">
        <div className="periodes" role="group" aria-label="Période">
          {PERIODES.map(([j, nom]) => <button key={j} className={j === jours ? 'actif' : ''} aria-pressed={j === jours} onClick={() => setJours(j)}>{nom}</button>)}
        </div>
        <select value={pays} onChange={(e) => setPays(e.target.value)} aria-label="Filtrer par pays">
          <option value="">Tous les pays</option>
          {lignesPays.map((p) => <option key={p.pays} value={p.pays}>{nomPays(p.pays)} ({p.nombre})</option>)}
        </select>
        <button className="bouton discret" onClick={exporter} disabled={!filtres.contacts.length}><i className="fa-solid fa-file-csv" aria-hidden="true"></i>Exporter les messages</button>
      </div>
      <div className="tuiles">
        <div className="tuile"><b>{donnees.total}</b><span>visites</span></div>
        <div className="tuile"><b>{lignesPays.filter((p) => p.pays !== 'XX').length}</b><span>pays</span></div>
        <div className="tuile"><b>{donnees.contacts.length}</b><span>messages reçus</span></div>
      </div>
      <section className="carte-admin">
        <h2><i className="fa-solid fa-flag" aria-hidden="true"></i>Par pays</h2>
        <Barres lignes={lignesPays} total={donnees.total} cle={(l) => l.pays} />
      </section>
      <section className="carte-admin">
        <h2><i className="fa-solid fa-location-dot" aria-hidden="true"></i>Par région</h2>
        <Barres lignes={filtres.regions} total={donnees.total} cle={(l) => l.pays + l.region} />
      </section>
      <section className="carte-admin">
        <h2><i className="fa-solid fa-envelope-open-text" aria-hidden="true"></i>Messages laissés avec accord</h2>
        {donnees.contacts.length > 0 && <span className="cherche"><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Rechercher un nom, une adresse, un mot…" value={recherche} onChange={(e) => setRecherche(e.target.value)} aria-label="Rechercher dans les messages" /></span>}
        {donnees.contacts.length > 0 && filtres.contacts.length === 0 && <p className="vide">Aucun message ne correspond.</p>}
        {donnees.contacts.length === 0 && <p className="vide">Aucun message pour le moment. Les visiteurs qui veulent être recontactés passent par le formulaire en bas du site.</p>}
        <ul className="messages">
          {filtres.contacts.map((c) => (
            <li key={c.id}>
              <div className="tete-msg">
                <b>{c.nom || 'Sans nom'}</b>
                <span>{c.email}</span>
                <span className="lieu"><Drapeau code={c.pays} /> {c.region}, {nomPays(c.pays)}</span>
                <span className="quand">{date(c.cree)}</span>
              </div>
              <p>{c.message}</p>
              <div className="actions-msg">
                <a className="bouton" href={`mailto:${c.email}?subject=${encodeURIComponent('Suite à ton message sur yummadev.com')}`}><i className="fa-solid fa-reply" aria-hidden="true"></i>Répondre</a>
                <button className="bouton discret" onClick={() => supprimer(c)}><i className="fa-solid fa-trash" aria-hidden="true"></i>Effacer</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <p className="note-legale">Aucune adresse IP, aucun cookie et aucune empreinte ne sont gardés : seulement un compteur par jour, pays et région, effacé après 13 mois. Les messages sont effacés après 2 ans, ou dès que la personne le demande.</p>
    </div>
  )
}
