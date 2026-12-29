import { useContenu, useFichier, useTextes } from '../contexte.js'

const ICONES = { 'Sécurité': 'fa-shield-halved', 'Réseaux et systèmes': 'fa-network-wired', 'Développement': 'fa-code', 'Données': 'fa-database', 'Langues': 'fa-language' }

// Mon CV en bref : l'essentiel en un coup d'œil, et le PDF complet à télécharger
export default function Cv() {
  const lienCv = useFichier('cv')
  const T = useTextes()
  const { formation, experiences, competences } = useContenu()
  return (
    <section id="cv">
      <div className="wrap">
        <div className="titre">
          <p className="note rv">{T.cvNote}</p>
          <h2 className="rv">{T.cvTitre}</h2>
        </div>
        <div className="cv-grille">
          <div className="cv-col">
            <h3 className="cv-tete rv"><i className="fa-solid fa-briefcase" aria-hidden="true"></i>Expériences</h3>
            <ol className="cv-liste">
              {experiences.map((x, i) => (
                <li key={i + x.lieu} className="cv-ligne rv">
                  <span className="cv-dates">{x.dates}</span>
                  <b>{x.lieu}</b><span className="cv-role">{x.titre}</span>
                  <p>{x.texte}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="cv-col">
            <h3 className="cv-tete rv"><i className="fa-solid fa-graduation-cap" aria-hidden="true"></i>Formation</h3>
            <ol className="cv-liste">
              {formation.map((f, i) => (
                <li key={i + f.titre} className="cv-ligne rv">
                  <span className="cv-dates">{f.dates}{f.enCours && <em className="cv-encours">en cours</em>}</span>
                  <b>{f.titre}</b>
                  <p>{f.lieu}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <h3 className="cv-tete rv cv-tete-comp"><i className="fa-solid fa-list-check" aria-hidden="true"></i>Compétences</h3>
        <div className="cv-comp">
          {competences.map((c, i) => (
            <div key={i + c.groupe} className="cv-carte rv">
              <b><i className={'fa-solid ' + (ICONES[c.groupe] || 'fa-circle-check')} aria-hidden="true"></i>{c.groupe}</b>
              <ul>{String(c.liste).split('·').map((o) => o.trim()).filter(Boolean).map((o) => <li key={o}>{o}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="cv-action rv">
          <p>Le CV complet, avec tous les projets et les modules suivis :</p>
          <a className="btn plein aimant" href={lienCv} download="CV-Saleh-Mahamat-Saleh.pdf"><i className="fa-solid fa-file-arrow-down" aria-hidden="true"></i>{T.cvBouton}</a>
        </div>
      </div>
    </section>
  )
}
