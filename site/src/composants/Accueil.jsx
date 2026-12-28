import { DEFAUTS, useContenu, useFichier } from '../contexte.js'
import Chiffres from './Chiffres.jsx'
import Ecrit from './Ecrit.jsx'
import Roles from './Roles.jsx'

export default function Accueil() {
  const lienPhoto = useFichier('photo')
  const lienCv = useFichier('cv')
  const { profil: PROFIL } = useContenu()
  return (
    <section id="accueil">
      <div className="wrap">
        <div>
          <p className="note rv">salut, moi c'est</p>
          <h1><Ecrit>{PROFIL.prenom}</Ecrit></h1>
          <Roles texte={PROFIL.roles || DEFAUTS.profil.roles} />
          <p className="phrase rv">{PROFIL.presentation || DEFAUTS.profil.presentation}</p>
          <div className="actions rv">
            <a className="btn plein aimant" href="#projets"><i className="fa-solid fa-plane-departure" aria-hidden="true"></i>Voir mes projets</a>
            <a className="btn vide aimant" href={lienCv} download="CV-Saleh-Mahamat-Saleh.pdf"><i className="fa-solid fa-download" aria-hidden="true"></i>Télécharger mon CV</a>
          </div>
          <p className="dispo rv"><span></span>Disponible pour un stage de trois mois</p>
        </div>
        <div className="portrait rv" id="portrait">
          <svg className="boucle" viewBox="0 0 460 560" aria-hidden="true">
            <path id="boucle" d="M230 40 C 430 30 470 260 420 360 C 370 470 90 480 40 370 C -10 260 30 50 230 40 Z" fill="none" stroke="#2b4f86" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" opacity=".55" />
            <g>
              <path d="M0 -13 L3 -4 L14 1 L14 4 L3 2 L2 9 L6 12 L6 14 L0 12 L-6 14 L-6 12 L-2 9 L-3 2 L-14 4 L-14 1 L-3 -4 Z" fill="#e8743b" transform="rotate(90)" />
              <animateMotion dur="16s" repeatCount="indefinite" rotate="auto"><mpath href="#boucle" /></animateMotion>
            </g>
          </svg>
          <div className="ovale a" data-p="-8"></div>
          <div className="ovale b" data-p="-8"></div>
          <div className="cadre" data-p="10"><img src={lienPhoto} alt={PROFIL.nom} width="560" height="711" /></div>
          <div className="badge g" data-p="18"><div><b>3 000 km</b><span>de N'Djaména à Safi</span></div></div>
          <div className="badge d" data-p="18"><div><b>ouvert aux stages</b><span>3 mois · cybersécurité</span></div></div>
        </div>
      </div>
      <div className="wrap bas">
        <Chiffres />
      </div>
    </section>
  )
}
