import { useState } from 'react'
import { useContenu, useFichier, useTextes } from '../contexte.js'
import Formulaire from './Formulaire.jsx'
import Ecrit from './Ecrit.jsx'

const NOMS = { 'fa-github': 'GitHub', 'fa-linkedin': 'LinkedIn', 'fa-tiktok': 'TikTok', 'fa-instagram': 'Instagram', 'fa-facebook': 'Facebook' }

export default function Contact() {
  const lienCv = useFichier('cv')
  const { liens: LIENS, profil: PROFIL } = useContenu()
  const T = useTextes()
  const [copie, setCopie] = useState('')
  const copier = async () => {
    try { await navigator.clipboard.writeText(PROFIL.email); setCopie('Adresse copiée, à toi de jouer.') }
    catch { setCopie(PROFIL.email) }
    setTimeout(() => setCopie(''), 3000)
  }
  return (
    <section id="contact">
      <div className="wrap">
        <div className="envol">
          <div>
            <p className="note rv">{T.contactNote}</p>
            <h2><Ecrit>{T.contactTitre}</Ecrit></h2>
            <p className="appel rv">{T.contactTexte}</p>
            <p className="dispo clair rv"><i className="fa-solid fa-circle-check" aria-hidden="true"></i>{T.disponible}</p>
            <div className="courrier rv">
              <span className="adresse"><i className="fa-solid fa-envelope" aria-hidden="true"></i>{PROFIL.email}</span>
              <a className="btn clair aimant" href={'mailto:' + PROFIL.email}><i className="fa-solid fa-paper-plane" aria-hidden="true"></i>Écrire</a>
              <button className="btn contour aimant" onClick={copier}><i className="fa-regular fa-copy" aria-hidden="true"></i>Copier</button>
            </div>
            <p className="copie" aria-live="polite">{copie}</p>
            <div className="reseaux rv">
              {LIENS.map((l) => (
                <a key={l.url + l.texte} className="rond aimant" href={l.url} aria-label={NOMS[l.icone] || l.texte}>
                  <i className={'fa-brands ' + l.icone} aria-hidden="true"></i><span>{l.texte}</span>
                </a>
              ))}
              <a className="rond aimant" href={lienCv} download="CV-Saleh-Mahamat-Saleh.pdf" aria-label="Télécharger mon CV">
                <i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i><span>Mon CV</span>
              </a>
            </div>
          </div>
          <div className="ciel" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              <circle className="orbite" cx="200" cy="200" r="170" />
              <circle className="orbite" cx="200" cy="200" r="120" strokeDasharray="2 8" />
              {[[60, 70], [330, 60], [360, 250], [40, 300], [250, 30], [150, 360]].map(([x, y], k) => (
                <circle key={k} className="etoile" cx={x} cy={y} r="2" style={{ animationDelay: k * 0.5 + 's' }} />
              ))}
              <path id="decollage" className="chemin" d="M90 300 C 120 160, 260 120, 310 110" />
              <circle className="halo" cx="90" cy="300" r="8" />
              <circle className="point" cx="90" cy="300" r="7" />
              <circle className="halo" cx="310" cy="110" r="8" style={{ animationDelay: '1.2s' }} />
              <circle className="point" cx="310" cy="110" r="7" />
              <text className="ville" x="70" y="338">SAF</text>
              <text className="petit" x="58" y="356">Safi, Maroc</text>
              <text className="ville" x="296" y="86">???</text>
              <text className="petit" x="270" y="64">ton entreprise</text>
              <g>
                <path d="M0 -13 L3 -4 L14 1 L14 4 L3 2 L2 9 L6 12 L6 14 L0 12 L-6 14 L-6 12 L-2 9 L-3 2 L-14 4 L-14 1 L-3 -4 Z" fill="#ffd08a" transform="rotate(90) scale(1.3)" />
                <animateMotion dur="5s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".5 0 .3 1"><mpath href="#decollage" /></animateMotion>
              </g>
            </svg>
          </div>
        </div>
        <Formulaire titre={T.formulaireTitre} />
        <footer>
          <img src="/logo-clair.svg" alt="" width="44" height="44" />
          <span className="pied-nom">{PROFIL.nom}</span>
          <span>© {new Date().getFullYear()} · {T.piedDePage} · <a href="/confidentialite">Confidentialité</a></span>
        </footer>
      </div>
    </section>
  )
}
