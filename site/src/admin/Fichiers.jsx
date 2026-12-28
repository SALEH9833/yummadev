import { useRef, useState } from 'react'
import { FICHIERS } from '../../../lib/fichiers.js'

const dateLisible = (iso) => new Date(iso).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' })
const taille = (o) => (o > 1e6 ? (o / 1e6).toFixed(1) + ' Mo' : Math.round(o / 1e3) + ' Ko')

function Carte({ nom, def, version, base, misAJour, annoncer }) {
  const champ = useRef(null)
  const [choisi, setChoisi] = useState(null)
  const [envoi, setEnvoi] = useState(false)
  const lien = version ? `/api/fichier/${nom}?v=${Date.parse(version.maj)}` : def.origine

  const choisir = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!def.types.includes(f.type)) { annoncer('erreur', nom === 'cv' ? 'Choisis un fichier PDF.' : 'Choisis une image PNG, WebP ou JPEG.'); e.target.value = ''; return }
    if (f.size > def.max) { annoncer('erreur', `Fichier trop lourd : ${taille(def.max)} au plus.`); e.target.value = ''; return }
    if (!f.type.startsWith('image/')) { setChoisi({ fichier: f, apercu: null }); return }
    // Aperçu en data: (la politique de sécurité du site n'autorise pas les adresses blob:)
    const lecteur = new FileReader()
    lecteur.onload = () => setChoisi({ fichier: f, apercu: String(lecteur.result) })
    lecteur.readAsDataURL(f)
  }

  const envoyer = async () => {
    setEnvoi(true)
    try {
      const r = await fetch('/api/admin/fichier/' + nom, { method: 'PUT', headers: { 'Content-Type': choisi.fichier.type }, body: choisi.fichier })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.erreur || 'Erreur ' + r.status)
      misAJour(nom, { maj: d.maj, taille: d.taille })
      setChoisi(null)
      champ.current.value = ''
      annoncer('ok', `${def.titre} remplacé. Le site affiche le nouveau fichier dans moins d'une minute.`)
    } catch (e) { annoncer('erreur', e.message) }
    setEnvoi(false)
  }

  const origine = async () => {
    if (!confirm(`Remettre ${nom === 'cv' ? 'le CV' : 'la photo'} d'origine ?`)) return
    setEnvoi(true)
    try {
      const r = await fetch('/api/admin/fichier/' + nom, { method: 'DELETE' })
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erreur || 'Erreur ' + r.status)
      misAJour(nom, null)
      annoncer('ok', 'Fichier d\'origine remis.')
    } catch (e) { annoncer('erreur', e.message) }
    setEnvoi(false)
  }

  return (
    <div className="element ouvert carte-fichier">
      <div className="fichier-apercu">
        {nom === 'photo'
          ? <img src={choisi?.apercu || lien} alt="Aperçu de la photo" />
          : <div className="pdf"><i className="fa-solid fa-file-pdf" aria-hidden="true"></i><a href={lien} target="_blank" rel="noopener">Ouvrir le CV actuel</a></div>}
      </div>
      <div className="fichier-infos">
        <h2>{def.titre}</h2>
        <p className="sous">{version ? `Envoyé le ${dateLisible(version.maj)} · ${taille(version.taille)}` : 'Fichier d\'origine du site'}</p>
        <p className="aide">{def.aide}</p>
        <label className="bouton discret choisir">
          <i className="fa-solid fa-upload" aria-hidden="true"></i>{choisi ? choisi.fichier.name : 'Choisir un fichier'}
          <input ref={champ} type="file" accept={def.types.join(',')} onChange={choisir} hidden />
        </label>
        <div className="fichier-actions">
          <button className="bouton" onClick={envoyer} disabled={!choisi || envoi || !base}>{envoi ? 'Envoi…' : 'Remplacer'}</button>
          {version && <button className="bouton discret" onClick={origine} disabled={envoi}>Revenir à l'origine</button>}
        </div>
      </div>
    </div>
  )
}

export default function Fichiers({ versions, base, misAJour, annoncer }) {
  return (
    <div className="liste">
      {Object.entries(FICHIERS).map(([nom, def]) => (
        <Carte key={nom} nom={nom} def={def} version={versions?.[nom]} base={base} misAJour={misAJour} annoncer={annoncer} />
      ))}
    </div>
  )
}
