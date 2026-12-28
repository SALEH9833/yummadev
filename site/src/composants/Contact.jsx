import { LIENS, PROFIL } from '../donnees.js'

export default function Contact() {
  return (
    <section id="contact">
      <svg className="palmiers" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" fill="currentColor">
        <path d="M120 300 C130 220 140 170 160 120 L168 122 C152 175 146 225 142 300Z" />
        <path d="M163 120 c-40-30-90-30-120-10 40-6 80 4 116 22zM163 120 c10-45 50-70 90-70-36 14-62 40-80 76zM163 120 c40-16 90-6 116 24-38-14-78-18-112-16zM163 120 c-20-40-60-56-96-50 34 8 64 28 88 58z" />
        <path d="M1300 300 C1290 230 1275 180 1250 140 L1258 136 C1286 180 1300 230 1318 300Z" />
        <path d="M1252 138 c40-28 90-26 118-4-40-4-80 8-114 28zM1252 138 c-14-44-52-66-92-64 36 12 64 36 84 70zM1252 138 c-42-12-90 0-114 32 36-16 76-22 110-20z" />
      </svg>
      <div className="wrap">
        <div className="billet rv">
          <div className="gauche">
            <div className="passager">
              <img src="/saleh.webp" alt="" width="560" height="783" />
              <div className="champ"><small>Passager</small><b>{PROFIL.nom}</b></div>
            </div>
            <p className="note">prochaine destination ?</p>
            <h2>Ton équipe</h2>
            <div className="trajet">SAF<span></span><i className="fa-solid fa-plane" aria-hidden="true"></i><span></span>???</div>
            <p className="appel">Je cherche un stage de trois mois en cybersécurité, en réseaux ou en développement web. Écris-moi, je réponds vite.</p>
            <a className="btn plein aimant" href={'mailto:' + PROFIL.email}><i className="fa-solid fa-envelope" aria-hidden="true"></i>{PROFIL.email}</a>
          </div>
          <div className="droite">
            <p className="titre-billet">Carte d'embarquement de {PROFIL.nom}</p>
            {LIENS.map((l) => (
              <a key={l.url} className="lien aimant" href={l.url}><i className={'fa-brands ' + l.icone} aria-hidden="true"></i>{l.texte}</a>
            ))}
            <div className="barres" aria-hidden="true"></div>
          </div>
        </div>
        <footer><span>{PROFIL.prenom}</span>© {new Date().getFullYear()} {PROFIL.nom} · conçu par YümmaDev</footer>
      </div>
    </section>
  )
}
