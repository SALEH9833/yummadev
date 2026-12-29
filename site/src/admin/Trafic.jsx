import { useEffect, useState } from 'react'
import Drapeau from './Drapeau.jsx'
import Courbe from './Courbe.jsx'
import { remplir } from './jours.js'
import { nomPays } from './pays.js'

const PERIODES = [[1, "Aujourd'hui"], [7, '7 jours'], [30, '30 jours']]
const APPAREILS = { desktop: ['fa-solid fa-desktop', 'Ordinateur'], mobile: ['fa-solid fa-mobile-screen', 'Téléphone'], tablet: ['fa-solid fa-tablet-screen-button', 'Tablette'] }
const SYSTEMES = [[/windows/i, 'fa-brands fa-windows'], [/ios|mac/i, 'fa-brands fa-apple'], [/android/i, 'fa-brands fa-android'], [/linux|ubuntu|chrome ?os/i, 'fa-brands fa-linux']]
const NAVIGATEURS = [[/edge/i, 'fa-brands fa-edge'], [/chrome/i, 'fa-brands fa-chrome'], [/safari/i, 'fa-brands fa-safari'], [/firefox/i, 'fa-brands fa-firefox-browser'], [/opera/i, 'fa-brands fa-opera'], [/samsung/i, 'fa-solid fa-mobile-screen']]
const SOURCES = [
  [/(^|\.)google\./, 'Google', 'fa-brands fa-google'], [/bing\.com$/, 'Bing', 'fa-brands fa-microsoft'],
  [/facebook\.com$|^fb\.me$/, 'Facebook', 'fa-brands fa-facebook'], [/instagram\.com$/, 'Instagram', 'fa-brands fa-instagram'],
  [/linkedin\.com$|^lnkd\.in$/, 'LinkedIn', 'fa-brands fa-linkedin'], [/tiktok\.com$/, 'TikTok', 'fa-brands fa-tiktok'],
  [/whatsapp\.(com|net)$|^wa\.me$/, 'WhatsApp', 'fa-brands fa-whatsapp'], [/^t\.co$|(^|\.)x\.com$|twitter\.com$/, 'X', 'fa-brands fa-x-twitter'],
  [/github\.com$/, 'GitHub', 'fa-brands fa-github'], [/youtube\.com$|^youtu\.be$/, 'YouTube', 'fa-brands fa-youtube'],
  [/t\.me$|telegram/, 'Telegram', 'fa-brands fa-telegram'], [/yummadev\.com$|salehmahamatsaleh\.com$/, 'Tes sites', 'fa-solid fa-link'],
]
const icone = (liste, v, defaut) => liste.find(([re]) => re.test(v))?.[1] || defaut
const source = (h) => {
  if (!h) return ['Accès direct', 'fa-solid fa-arrow-pointer']
  const s = SOURCES.find(([re]) => re.test(h))
  return s ? [s[1], s[2]] : [h, 'fa-solid fa-globe']
}

// Regroupe les lignes qui donnent le même libellé (par exemple l.facebook.com et m.facebook.com)
function regrouper(lignes, nommer) {
  const m = new Map()
  for (const l of lignes) {
    const [nom, ico] = nommer(l.valeur)
    const x = m.get(nom) || { nom, ico, visites: 0, vues: 0 }
    x.visites += l.visites; x.vues += l.vues
    m.set(nom, x)
  }
  return [...m.values()].sort((a, b) => b.visites - a.visites)
}

function Liste({ titre, ico, lignes, total }) {
  const max = Math.max(1, ...lignes.map((l) => l.visites))
  return (
    <section className="carte-admin">
      <h2><i className={ico} aria-hidden="true"></i>{titre}</h2>
      {lignes.length === 0 ? <p className="vide">Pas encore de données.</p> : (
        <ul className="barres">
          {lignes.slice(0, 8).map((l) => (
            <li key={l.nom}>
              <span className="lib">{l.drapeau ? <Drapeau code={l.drapeau} /> : <i className={l.ico + ' ico-ligne'} aria-hidden="true"></i>} {l.nom}</span>
              <span className="jauge"><span style={{ width: `${(l.visites / max) * 100}%` }}></span></span>
              <span className="val">{l.visites}<small>{total ? ` · ${Math.round((l.visites / total) * 100)} %` : ''}</small></span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

function Reglage({ manque, site }) {
  return (
    <section className="carte-admin reglage">
      <h2><i className="fa-solid fa-plug" aria-hidden="true"></i>Relier Cloudflare Web Analytics</h2>
      <p>Pour afficher le trafic de {site.nom.toLowerCase()} ({site.adresse}), ajoute ces variables dans Cloudflare Pages, projet yummadev, Settings, Variables and Secrets :</p>
      <ul className="variables">{manque.map((v) => <li key={v}><code>{v}</code></li>)}</ul>
      <p className="note-legale">Le jeton (CF_API_TOKEN) se met en type Secret. Il ne s'affiche jamais ici et ne quitte pas le serveur. Redéploie le site après l'ajout.</p>
    </section>
  )
}

export default function Trafic() {
  const [site, setSite] = useState('portfolio')
  const [jours, setJours] = useState(7)
  const [d, setD] = useState(null)

  useEffect(() => {
    let actif = true
    fetch(`/api/admin/trafic?site=${site}&jours=${jours}`)
      .then((r) => r.json().catch(() => ({ erreur: 'Réponse illisible' })))
      .then((x) => { if (actif) setD({ ...x, cle: site + jours }) })
      .catch(() => { if (actif) setD({ erreur: 'Impossible de joindre le serveur', cle: site + jours }) })
    return () => { actif = false }
  }, [site, jours])

  const charge = d && d.cle === site + jours
  const sites = d?.sites || { portfolio: { nom: 'Portfolio', adresse: 'yummadev.com' }, quiz: { nom: 'Quiz', adresse: 'quiz.salehmahamatsaleh.com' } }
  const total = charge && d.total ? d.total.visites : 0
  const prets = charge && d.pret && !d.erreur

  return (
    <div className="trafic">
      <div className="barre-filtres">
        <div className="periodes" role="group" aria-label="Site">
          {Object.entries(sites).map(([k, s]) => <button key={k} className={k === site ? 'actif' : ''} aria-pressed={k === site} onClick={() => setSite(k)}><i className={'fa-solid ' + (k === 'quiz' ? 'fa-circle-question' : 'fa-briefcase')} aria-hidden="true"></i> {s.nom}</button>)}
        </div>
        <div className="periodes" role="group" aria-label="Période">
          {PERIODES.map(([j, nom]) => <button key={j} className={j === jours ? 'actif' : ''} aria-pressed={j === jours} onClick={() => setJours(j)}>{nom}</button>)}
        </div>
        <a className="bouton discret" href={'https://' + sites[site].adresse} target="_blank" rel="noopener"><i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>{sites[site].adresse}</a>
      </div>

      {!charge && <p className="vide">Chargement du trafic…</p>}
      {charge && d.pret === false && <Reglage manque={d.manque} site={sites[site]} />}
      {charge && d.erreur && <p className="message erreur">{d.erreur}</p>}

      {prets && (
        <>
          <div className="tuiles quatre">
            <div className="tuile"><span className="ico bleu"><i className="fa-solid fa-users" aria-hidden="true"></i></span><b>{d.total.visites}</b><span>visites</span></div>
            <div className="tuile"><span className="ico vert"><i className="fa-solid fa-eye" aria-hidden="true"></i></span><b>{d.total.vues}</b><span>pages vues</span></div>
            <div className="tuile"><span className="ico orange"><i className="fa-solid fa-flag" aria-hidden="true"></i></span><b>{d.pays.filter((p) => p.valeur && p.valeur !== 'XX').length}</b><span>pays</span></div>
            <div className="tuile"><span className="ico jaune"><i className="fa-solid fa-mobile-screen" aria-hidden="true"></i></span><b>{total ? Math.round(((d.appareils.find((a) => a.valeur === 'mobile')?.visites || 0) / total) * 100) : 0} %</b><span>sur téléphone</span></div>
          </div>
          {jours > 1 && (
            <section className="carte-admin">
              <h2><i className="fa-solid fa-chart-line" aria-hidden="true"></i>Visites par jour</h2>
              <Courbe jours={remplir(d.parJour.map((j) => ({ jour: j.jour, nombre: j.visites })), jours)} />
            </section>
          )}
          <div className="grille-trafic">
            <Liste titre="Pays" ico="fa-solid fa-earth-africa" total={total} lignes={d.pays.map((p) => ({ nom: nomPays(p.valeur), drapeau: p.valeur, visites: p.visites, vues: p.vues }))} />
            <Liste titre="Appareils" ico="fa-solid fa-mobile-screen-button" total={total} lignes={regrouper(d.appareils, (v) => { const a = APPAREILS[v]; return a ? [a[1], a[0]] : [v || 'Inconnu', 'fa-solid fa-question'] })} />
            <Liste titre="Systèmes" ico="fa-solid fa-gears" total={total} lignes={regrouper(d.systemes, (v) => [v || 'Inconnu', icone(SYSTEMES, v, 'fa-solid fa-microchip')])} />
            <Liste titre="Navigateurs" ico="fa-solid fa-compass" total={total} lignes={regrouper(d.navigateurs, (v) => [v || 'Inconnu', icone(NAVIGATEURS, v, 'fa-solid fa-globe')])} />
            <Liste titre="D'où viennent les visiteurs" ico="fa-solid fa-share-nodes" total={total} lignes={regrouper(d.sources, source)} />
            <Liste titre="Pages les plus vues" ico="fa-solid fa-file-lines" total={total} lignes={d.pages.map((p) => ({ nom: p.valeur || '/', ico: 'fa-solid fa-file', visites: p.visites, vues: p.vues }))} />
          </div>
          <p className="note-legale">Données de Cloudflare Web Analytics : sans cookie ni empreinte du navigateur. Les chiffres peuvent être échantillonnés quand le trafic est important.</p>
        </>
      )}
    </div>
  )
}
