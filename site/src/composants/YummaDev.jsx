import { useContenu } from '../contexte.js'
import Ecrit from './Ecrit.jsx'

export default function YummaDev() {
  const { cartes: CARTES } = useContenu()
  return (
    <section id="yummadev">
      <div className="wrap">
        <div className="titre">
          <p className="note rv">en dehors des cours</p>
          <h2><Ecrit>YümmaDev</Ecrit></h2>
          <p className="rv">Ma marque de vidéos courtes : j'explique la cybersécurité et le développement web simplement, pour que chacun sache se protéger en ligne.</p>
        </div>
        <div className="postales">
          {CARTES.map((c, i) => (
            <article className="postale rv" key={i + c.titre}>
              <h3>{c.titre}</h3>
              <p>{c.texte}</p>
              <div className="timbre" aria-hidden="true"><div style={{ background: c.couleur }}>Y</div></div>
              <span className="cachet" aria-hidden="true">{c.cachet}<br />2026<br />YÜMMADEV</span>
            </article>
          ))}
        </div>
        <a className="btn plein tiktok aimant rv" href="https://www.tiktok.com/@yummadev"><i className="fa-brands fa-tiktok" aria-hidden="true"></i>Voir les vidéos @yummadev</a>
      </div>
    </section>
  )
}
