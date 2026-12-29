import { useEffect, useRef, useState } from 'react'

const DUREE = 15 * 60 // secondes d'inactivité avant la déconnexion
const ALERTE = 60 // l'avertissement apparaît pendant la dernière minute
const SORTIE = '/cdn-cgi/access/logout'
const format = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

// Déconnexion automatique après 15 minutes sans rien toucher, avec une minute pour rester connecté
export default function Session({ quitter }) {
  const derniere = useRef(0)
  const [restant, setRestant] = useState(DUREE)

  useEffect(() => {
    derniere.current = Date.now()
    let alerte = false
    const activite = () => { if (!alerte) derniere.current = Date.now() }
    const evenements = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'input']
    evenements.forEach((e) => addEventListener(e, activite, { passive: true }))
    const minuteur = setInterval(() => {
      const r = Math.min(DUREE, Math.max(0, DUREE - Math.floor((Date.now() - derniere.current) / 1000)))
      alerte = r <= ALERTE
      setRestant(r)
      if (r === 0) { clearInterval(minuteur); quitter(SORTIE) }
    }, 1000)
    const rester = () => { alerte = false; derniere.current = Date.now(); setRestant(DUREE) }
    addEventListener('session-rester', rester)
    return () => { evenements.forEach((e) => removeEventListener(e, activite)); clearInterval(minuteur); removeEventListener('session-rester', rester) }
  }, [quitter])

  const alerte = restant <= ALERTE
  return (
    <>
      <span className={'puce-session' + (restant <= 180 ? ' bientot' : '')} title="Déconnexion automatique après 15 minutes sans activité">
        <i className="fa-regular fa-clock" aria-hidden="true"></i>{format(restant)}
      </span>
      {alerte && (
        <div className="voile-modale" role="presentation">
          <div className="modale" role="alertdialog" aria-modal="true" aria-labelledby="titre-session" aria-describedby="texte-session">
            <span className="ico-modale"><i className="fa-solid fa-hourglass-half" aria-hidden="true"></i></span>
            <h2 id="titre-session">Toujours là ?</h2>
            <p id="texte-session">Par sécurité, tu seras déconnecté dans <b>{restant} seconde{restant > 1 ? 's' : ''}</b>. Les modifications non enregistrées seront perdues.</p>
            <div className="boutons-modale">
              <button className="bouton discret" onClick={() => quitter(SORTIE)}>Se déconnecter</button>
              <button className="bouton" autoFocus onClick={() => dispatchEvent(new Event('session-rester'))}>Rester connecté</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
