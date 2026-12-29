import { useRef, useState } from 'react'

// Formulaire de contact : la personne laisse elle-même son e-mail et coche son accord.
// Rien n'est enregistré sans cet accord, et elle peut demander la suppression à tout moment.
export default function Formulaire({ titre }) {
  const [etat, setEtat] = useState({ type: '', texte: '' })
  const [envoi, setEnvoi] = useState(false)
  const debut = useRef(0)
  const toucher = () => { if (!debut.current) debut.current = Date.now() }

  const envoyer = async (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const donnees = {
      nom: String(f.get('nom') || '').trim(),
      email: String(f.get('email') || '').trim(),
      message: String(f.get('message') || '').trim(),
      accord: f.get('accord') === 'on',
      site: String(f.get('site') || ''),
      duree: debut.current ? Date.now() - debut.current : 0,
    }
    if (!donnees.accord) { setEtat({ type: 'erreur', texte: 'Coche la case pour accepter que je te recontacte.' }); return }
    setEnvoi(true)
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(donnees) })
      const d = await r.json().catch(() => ({}))
      if (!r.ok) throw new Error(d.erreur || 'Envoi impossible, réessaie dans un instant.')
      e.target.reset()
      setEtat({ type: 'ok', texte: 'Merci, ton message est bien arrivé. Je te réponds par e-mail.' })
    } catch (err) { setEtat({ type: 'erreur', texte: err.message }) }
    setEnvoi(false)
  }

  return (
    <form className="formulaire-contact rv" onSubmit={envoyer} onFocus={toucher} noValidate={false}>
      <h3>{titre}</h3>
      <div className="champs">
        <label>Ton nom<input name="nom" maxLength={80} autoComplete="name" /></label>
        <label>Ton e-mail<input name="email" type="email" required maxLength={180} autoComplete="email" /></label>
        <label className="large">Ton message<textarea name="message" required maxLength={1500} rows={4} placeholder="Une offre de stage, un projet, une question…"></textarea></label>
        <label className="piege" aria-hidden="true">Site<input name="site" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="accord">
        <input type="checkbox" name="accord" required />
        <span>J'accepte que mon nom, mon e-mail, mon message et mon pays soient enregistrés pour que Saleh me réponde. Ils ne sont ni vendus ni partagés, et je peux demander leur suppression à tout moment. <a href="/confidentialite">En savoir plus</a></span>
      </label>
      <div className="envoi">
        <button className="btn clair aimant" disabled={envoi}><i className="fa-solid fa-paper-plane" aria-hidden="true"></i>{envoi ? 'Envoi…' : 'Envoyer'}</button>
        <p className={'retour ' + etat.type} role="status">{etat.texte}</p>
      </div>
    </form>
  )
}
