import { useRef, useState } from 'react'
import { nomImageProjet } from '../../../lib/fichiers.js'

const MAX = 1_500_000

// Réduit l'image (1600 px de large au plus) et la convertit en WebP pour qu'elle reste légère
function reduire(fichier) {
  return new Promise((ok, ko) => {
    const lecteur = new FileReader()
    lecteur.onerror = () => ko(new Error('Lecture impossible'))
    lecteur.onload = () => {
      const img = new Image()
      img.onerror = () => ko(new Error('Image illisible'))
      img.onload = () => {
        const k = Math.min(1, 1600 / img.width)
        const c = document.createElement('canvas')
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
        const essayer = (q) => c.toBlob((b) => {
          if (!b) return ko(new Error('Conversion impossible'))
          if (b.size > MAX && q > 0.5) return essayer(q - 0.1)
          ok({ blob: b, apercu: c.toDataURL('image/webp', 0.6) })
        }, 'image/webp', q)
        essayer(0.86)
      }
      img.src = String(lecteur.result)
    }
    lecteur.readAsDataURL(fichier)
  })
}

export default function ChampImage({ def, valeur, element, changer, annoncer }) {
  const champ = useRef(null)
  const [envoi, setEnvoi] = useState(false)
  const nom = nomImageProjet(element?.depot || element?.nom)

  const choisir = async (e) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { annoncer('erreur', 'Choisis une image PNG, JPEG ou WebP.'); return }
    setEnvoi(true)
    try {
      const { blob } = await reduire(f)
      if (blob.size > MAX) throw new Error('Image trop lourde même après réduction (1,5 Mo au plus).')
      const r = await fetch('/api/admin/fichier/' + nom, { method: 'PUT', headers: { 'Content-Type': blob.type }, body: blob })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.erreur || 'Erreur ' + r.status)
      changer(`/api/fichier/${nom}?v=${Date.parse(d.maj) || Date.now()}`)
      annoncer('ok', 'Image envoyée. Clique sur Enregistrer pour l\'afficher sur le site.')
    } catch (err) { annoncer('erreur', err.message) }
    setEnvoi(false)
  }

  const retirer = async () => {
    if (!confirm('Retirer l\'image de ce projet ? Le dessin du téléphone reviendra.')) return
    await fetch('/api/admin/fichier/' + nom, { method: 'DELETE' }).catch(() => {})
    changer('')
    annoncer('ok', 'Image retirée. Clique sur Enregistrer pour mettre le site à jour.')
  }

  return (
    <div className="champ champ-image">
      <span className="etiquette">{def.label}</span>
      <div className="zone-image">
        {valeur ? <img src={valeur} alt="" /> : <div className="sans-image"><i className="fa-regular fa-image" aria-hidden="true"></i><span>Pas encore d'image : le dessin du téléphone est affiché</span></div>}
        <div className="boutons-image">
          <input ref={champ} type="file" accept="image/png,image/jpeg,image/webp" hidden onChange={choisir} />
          <button type="button" className="bouton" onClick={() => champ.current.click()} disabled={envoi}><i className="fa-solid fa-upload" aria-hidden="true"></i>{envoi ? 'Envoi…' : valeur ? 'Changer l\'image' : 'Ajouter une image'}</button>
          {valeur && <button type="button" className="bouton discret" onClick={retirer} disabled={envoi}>Retirer</button>}
          <small>Une capture d'écran du projet. Elle est réduite et allégée automatiquement.</small>
        </div>
      </div>
    </div>
  )
}
