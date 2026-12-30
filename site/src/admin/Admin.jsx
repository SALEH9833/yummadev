import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SCHEMAS, verifier } from '../../../lib/schemas.js'
import { DEFAUTS } from '../contexte.js'
import Editeur from './Editeur.jsx'
import Fichiers from './Fichiers.jsx'
import Visiteurs from './Visiteurs.jsx'
import Tableau from './Tableau.jsx'
import Session from './Session.jsx'
import Trafic from './Trafic.jsx'

const ICONES = { profil: 'fa-user', chiffres: 'fa-hashtag', etapes: 'fa-route', savoirs: 'fa-suitcase', projets: 'fa-folder-open', cartes: 'fa-video', liens: 'fa-link', formation: 'fa-graduation-cap', experiences: 'fa-briefcase', competences: 'fa-list-check', fichiers: 'fa-image', textes: 'fa-font', visiteurs: 'fa-earth-africa', tableau: 'fa-gauge-high', trafic: 'fa-chart-pie' }
const SPECIAUX = { trafic: { titre: 'Trafic', aide: 'Le trafic Cloudflare de ton portfolio et de ton quiz : pays, appareils, systèmes, navigateurs, sources et pages.' }, tableau: { titre: 'Tableau de bord', aide: 'Ton site en un coup d\'œil : visites, messages et ce qu\'il reste à faire.' }, fichiers: { titre: 'Photo et CV' }, visiteurs: { titre: 'Visiteurs', aide: 'Audience anonyme par pays et par région, et messages laissés avec accord dans le formulaire de contact.' } }
const GROUPES = [
  ['Suivi', ['tableau', 'trafic', 'visiteurs']],
  ['Contenu du site', ['projets', 'savoirs', 'etapes', 'cartes', 'chiffres', 'textes']],
  ['CV', ['experiences', 'formation', 'competences', 'fichiers']],
  ['Réglages', ['profil', 'liens']],
]
const ORDRE = GROUPES.flatMap(([, l]) => l)

const dateLisible = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })

export default function Admin() {
  const [etat, setEtat] = useState('chargement') // chargement | refuse | pret | erreur
  const [moi, setMoi] = useState(null)
  const [contenu, setContenu] = useState(DEFAUTS)
  const [brouillon, setBrouillon] = useState(DEFAUTS)
  const [onglet, setOnglet] = useState('tableau')
  const [message, setMessage] = useState(null)
  const [envoi, setEnvoi] = useState(false)
  const [menu, setMenu] = useState(false)
  const sortie = useRef(false)

  // Quitter sans la question « modifications non enregistrées » (déconnexion volontaire ou automatique)
  const adresseSortie = moi?.sortie || '/cdn-cgi/access/logout'
  const quitter = useCallback(async () => {
    sortie.current = true
    // 1. efface le jeton de ce site, 2. ferme la session Cloudflare Access de l'équipe
    try { await fetch('/cdn-cgi/access/logout', { credentials: 'include', redirect: 'manual', cache: 'no-store' }) } catch { /* on continue */ }
    location.href = adresseSortie
  }, [adresseSortie])
  const aller = useCallback((k) => { setOnglet(k); setMenu(false); scrollTo({ top: 0 }) }, [])
  useEffect(() => {
    if (!menu) return
    const f = (e) => { if (e.key === 'Escape') setMenu(false) }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [menu])

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch('/api/admin/moi', { credentials: 'same-origin' })
        if (r.status === 401 || r.status === 403) { setEtat('refuse'); return }
        if (!r.ok) throw new Error()
        setMoi(await r.json())
        const c = await (await fetch('/api/contenu', { cache: 'no-store' })).json()
        const plein = { ...DEFAUTS, ...c }
        setContenu(plein)
        setBrouillon(plein)
        setEtat('pret')
      } catch { setEtat('erreur') }
    })()
  }, [])

  // Prévient avant de quitter la page avec des modifications non enregistrées
  const modifiees = useMemo(() => ORDRE.filter((k) => !SPECIAUX[k] && JSON.stringify(brouillon[k]) !== JSON.stringify(contenu[k])), [brouillon, contenu])
  useEffect(() => {
    const f = (e) => { if (modifiees.length && !sortie.current) { e.preventDefault(); e.returnValue = '' } }
    addEventListener('beforeunload', f)
    return () => removeEventListener('beforeunload', f)
  }, [modifiees])

  const annoncer = (type, texte) => { setMessage({ type, texte }); setTimeout(() => setMessage(null), 5000) }

  const enregistrer = async () => {
    const [propre, err] = verifier(onglet, brouillon[onglet])
    if (err) { annoncer('erreur', err); return }
    setEnvoi(true)
    try {
      const r = await fetch('/api/admin/contenu/' + onglet, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(propre) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.erreur || 'Erreur ' + r.status)
      setContenu((c) => ({ ...c, [onglet]: d.valeur }))
      setBrouillon((b) => ({ ...b, [onglet]: d.valeur }))
      setMoi((m) => ({ ...m, modifs: { ...m.modifs, [onglet]: { maj: new Date().toISOString(), auteur: m.email } } }))
      annoncer('ok', `${SCHEMAS[onglet].titre} enregistré. Le site est à jour dans moins d'une minute.`)
    } catch (e) { annoncer('erreur', e.message) }
    setEnvoi(false)
  }

  const reinitialiser = async () => {
    if (!confirm(`Remettre « ${SCHEMAS[onglet].titre} » comme à l'origine ? Tes modifications de cette partie seront perdues.`)) return
    setEnvoi(true)
    try {
      const r = await fetch('/api/admin/contenu/' + onglet, { method: 'DELETE' })
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erreur || 'Erreur ' + r.status)
      setContenu((c) => ({ ...c, [onglet]: DEFAUTS[onglet] }))
      setBrouillon((b) => ({ ...b, [onglet]: DEFAUTS[onglet] }))
      setMoi((m) => { const modifs = { ...m.modifs }; delete modifs[onglet]; return { ...m, modifs } })
      annoncer('ok', 'Valeurs d\'origine remises.')
    } catch (e) { annoncer('erreur', e.message) }
    setEnvoi(false)
  }

  if (etat === 'chargement') return <div className="plein"><p>Chargement…</p></div>
  if (etat === 'refuse') return (
    <div className="plein"><div className="boite">
      <i className="fa-solid fa-lock" aria-hidden="true"></i>
      <h1>Accès réservé</h1>
      <p>Cette page est protégée par Cloudflare Access. Connecte-toi avec ton adresse e-mail autorisée.</p>
      <a className="bouton" href="/admin">Se connecter</a>
    </div></div>
  )
  if (etat === 'erreur') return <div className="plein"><div className="boite"><h1>Impossible de charger</h1><p>Vérifie ta connexion puis recharge la page.</p></div></div>

  const schema = SPECIAUX[onglet] || SCHEMAS[onglet]
  const modif = moi?.modifs?.[onglet]
  const sale = modifiees.includes(onglet)

  const initiale = (moi.email || '?')[0].toUpperCase()

  return (
    <div className={'admin' + (menu ? ' menu-ouvert' : '')}>
      <aside className="sidebar" id="menu-admin" aria-label="Menu de l'administration">
        <div className="marque">
          <img src="/logo-clair.svg" alt="" width="38" height="38" />
          <div><b>YümmaDev</b><span>Administration</span></div>
          <button className="fermer-menu" onClick={() => setMenu(false)} aria-label="Fermer le menu"><i className="fa-solid fa-xmark" aria-hidden="true"></i></button>
        </div>
        <nav className="onglets" aria-label="Parties du portfolio">
          {GROUPES.map(([nomGroupe, cles]) => (
            <div key={nomGroupe} className="groupe">
              <p className="nom-groupe">{nomGroupe}</p>
              {cles.map((k) => (
                <button key={k} className={k === onglet ? 'actif' : ''} onClick={() => aller(k)} aria-current={k === onglet ? 'page' : undefined}>
                  <i className={'fa-solid ' + ICONES[k]} aria-hidden="true"></i><span>{(SPECIAUX[k] || SCHEMAS[k]).titre}</span>
                  {modifiees.includes(k) && <span className="point" title="Modifications non enregistrées"></span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="compte">
          <span className="avatar" aria-hidden="true">{initiale}</span>
          <div className="qui"><b>Connecté</b><span>{moi.email}</span></div>
          <button className="sortir" onClick={quitter} aria-label="Se déconnecter" title="Se déconnecter"><i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i></button>
        </div>
      </aside>
      <div className="voile-menu" onClick={() => setMenu(false)} aria-hidden="true"></div>

      <div className="principal">
        <header className="haut">
          <button className="burger" onClick={() => setMenu(true)} aria-label="Ouvrir le menu" aria-expanded={menu} aria-controls="menu-admin"><i className="fa-solid fa-bars" aria-hidden="true"></i></button>
          <div className="fil">
            <span><span className="admin-mot">Administration <i className="fa-solid fa-chevron-right" aria-hidden="true"></i> </span>{GROUPES.find(([, l]) => l.includes(onglet))?.[0]}</span>
            <b>{schema.titre}</b>
          </div>
          <span className="espace"></span>
          {modifiees.length > 0 && <span className="etat-modif"><span></span>{modifiees.length} partie{modifiees.length > 1 ? 's' : ''} non enregistrée{modifiees.length > 1 ? 's' : ''}</span>}
          <Session quitter={quitter} />
          <a className="voir-site" href="/" target="_blank" rel="noopener" title="Voir le site"><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i><span>Voir le site</span></a>
        </header>
        {!moi.base && <p className="alerte">La base de données n'est pas encore reliée au projet Cloudflare : tu peux regarder, mais pas enregistrer.</p>}
        <main className="zone">
          <div className="entete-zone">
            <h1>{schema.titre}</h1>
            {!SPECIAUX[onglet] && <p className="sous">{modif ? `Modifié le ${dateLisible(modif.maj)}` : 'Valeurs d\'origine du site'}</p>}
            {schema.aide && <p className="aide">{schema.aide}</p>}
          </div>
          {onglet === 'tableau' && <Tableau contenu={contenu} moi={moi} aller={aller} />}
          {onglet === 'visiteurs' && <Visiteurs annoncer={annoncer} />}
          {onglet === 'trafic' && <Trafic />}
          {onglet === 'visiteurs' || onglet === 'tableau' || onglet === 'trafic' ? null : onglet === 'fichiers'
            ? <Fichiers versions={contenu.fichiers} base={moi.base} annoncer={annoncer} misAJour={(nom, v) => setContenu((c) => { const f = { ...(c.fichiers || {}) }; if (v) f[nom] = v; else delete f[nom]; return { ...c, fichiers: f } })} />
            : <Editeur key={onglet} cle={onglet} schema={schema} annoncer={annoncer} valeur={brouillon[onglet]} changer={(v) => setBrouillon((b) => ({ ...b, [onglet]: v }))} />}
        </main>
      {!SPECIAUX[onglet] && <footer className="actions">
        {message && <p className={'message ' + message.type} role="status">{message.texte}</p>}
        <span className="espace"></span>
        {modif && <button className="bouton discret" onClick={reinitialiser} disabled={envoi}>Revenir à l'origine</button>}
        <button className="bouton discret" onClick={() => setBrouillon((b) => ({ ...b, [onglet]: contenu[onglet] }))} disabled={!sale || envoi}>Annuler</button>
        <button className="bouton" onClick={enregistrer} disabled={!sale || envoi || !moi.base}>{envoi ? 'Enregistrement…' : 'Enregistrer'}</button>
      </footer>}
      {SPECIAUX[onglet] && message && <footer className="actions"><p className={'message ' + message.type} role="status">{message.texte}</p></footer>}
      </div>
    </div>
  )
}
