import { ETAPES } from '../donnees.js'

export default function Itineraire() {
  return (
    <section id="parcours">
      <div className="wrap">
        <div className="titre"><p className="note rv">mon itinéraire</p><h2 className="rv">Du Tchad au Maroc</h2></div>
        <div className="escales">
          {ETAPES.map((e) => (
            <div className={'escale rv' + (e.fin ? ' fin' : '')} key={e.titre}>
              <div className="pastille"><i className={'fa-solid ' + e.icone} aria-hidden="true"></i></div>
              <div className="carte"><p className="quand">{e.quand}</p><h3>{e.titre}</h3><p>{e.texte}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
