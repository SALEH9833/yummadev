import { useId, useMemo, useState } from 'react'
import ChampImage from './ChampImage.jsx'

const vide = (champs) => Object.fromEntries(Object.entries(champs).map(([k, d]) => [k, d.type === 'oui' ? false : d.type === 'choix' ? d.choix[0][0] : d.type === 'couleur' ? '#2b4f86' : d.type === 'icone' ? 'fa-star' : '']))

function Champ({ nom, def, valeur, changer, element, annoncer }) {
  const id = 'c-' + nom + useId()
  if (def.type === 'image') return <ChampImage def={def} valeur={valeur} element={element} changer={changer} annoncer={annoncer} />
  if (def.type === 'oui') return (
    <label className="case"><input type="checkbox" checked={Boolean(valeur)} onChange={(e) => changer(e.target.checked)} /> {def.label}</label>
  )
  let saisie
  if (def.type === 'long') saisie = <textarea id={id} rows={3} maxLength={def.max} value={valeur || ''} onChange={(e) => changer(e.target.value)} />
  else if (def.type === 'choix') saisie = <select id={id} value={valeur} onChange={(e) => changer(e.target.value)}>{def.choix.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
  else if (def.type === 'couleur') saisie = <span className="ligne-champ"><input id={id} type="color" value={valeur || '#2b4f86'} onChange={(e) => changer(e.target.value)} /><code>{valeur}</code></span>
  else saisie = (
    <span className="ligne-champ">
      {def.type === 'icone' && <i className={'apercu-icone ' + (/^fa-(github|linkedin|tiktok|instagram|youtube|facebook|x-twitter|discord|whatsapp)$/.test(valeur) ? 'fa-brands ' : 'fa-solid ') + valeur} aria-hidden="true"></i>}
      {def.type === 'trace' && <svg className="apercu-trace" viewBox="0 0 80 60" aria-hidden="true"><path d={/^[MLHVCSQTAZmlhvcsqtaz0-9 .,-]*$/.test(valeur || '') ? valeur : ''} /></svg>}
      <input id={id} type={def.type === 'email' ? 'email' : def.type === 'url' ? 'url' : 'text'} maxLength={def.max || 600} value={valeur || ''} onChange={(e) => changer(e.target.value)} spellCheck={def.type === 'texte' || def.type === 'long'} />
    </span>
  )
  return (
    <div className="champ">
      <label htmlFor={id}>{def.label}{def.max && <small>{(valeur || '').length} / {def.max}</small>}</label>
      {saisie}
    </div>
  )
}

function Formulaire({ champs, valeur, changer, annoncer }) {
  return (
    <div className="formulaire">
      {Object.entries(champs).map(([nom, def]) => (
        <Champ key={nom} nom={nom} def={def} valeur={valeur?.[nom]} element={valeur} annoncer={annoncer} changer={(v) => changer({ ...valeur, [nom]: v })} />
      ))}
    </div>
  )
}

const sansAccent = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export default function Editeur({ schema, valeur, changer, annoncer }) {
  const [ouvert, setOuvert] = useState(0)
  const [recherche, setRecherche] = useState('')
  const [categorie, setCategorie] = useState('')
  const liste = useMemo(() => (Array.isArray(valeur) ? valeur : []), [valeur])
  const visibles = useMemo(() => {
    const q = sansAccent(recherche.trim())
    return liste.map((el, i) => [el, i]).filter(([el]) => (!categorie || el.categorie === categorie) && (!q || sansAccent(Object.values(el).join(' ')).includes(q)))
  }, [liste, recherche, categorie])
  if (schema.type === 'objet') return <div className="element ouvert"><Formulaire champs={schema.champs} valeur={valeur} changer={changer} annoncer={annoncer} /></div>
  const filtre = Boolean(recherche.trim() || categorie)
  const choixCat = schema.champs.categorie?.choix

  const fixe = schema.min && schema.min === schema.max
  const deplacer = (i, d) => { const j = i + d; if (j < 0 || j >= liste.length) return; const l = [...liste];[l[i], l[j]] = [l[j], l[i]]; changer(l); setOuvert(j) }
  const supprimer = (i) => { if (!confirm(`Supprimer « ${liste[i][schema.resume] || 'cet élément'} » ?`)) return; changer(liste.filter((_, k) => k !== i)); setOuvert(-1) }
  const ajouter = () => { changer([...liste, vide(schema.champs)]); setOuvert(liste.length) }

  return (
    <div className="liste">
      {liste.length > 3 && (
        <div className="filtre-liste">
          <span className="cherche"><i className="fa-solid fa-magnifying-glass" aria-hidden="true"></i><input type="search" placeholder="Rechercher…" value={recherche} onChange={(e) => setRecherche(e.target.value)} aria-label="Rechercher dans la liste" /></span>
          {choixCat && <select value={categorie} onChange={(e) => setCategorie(e.target.value)} aria-label="Filtrer par catégorie"><option value="">Toutes les catégories</option>{choixCat.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>}
          <span className="compte">{filtre ? `${visibles.length} sur ${liste.length}` : `${liste.length} éléments`}</span>
        </div>
      )}
      {visibles.length === 0 && <p className="vide">Aucun élément ne correspond.</p>}
      {visibles.map(([el, i]) => (
        <div key={i} className={'element' + (ouvert === i ? ' ouvert' : '')}>
          <div className="tete-element">
            <button className="titre-element" onClick={() => setOuvert(ouvert === i ? -1 : i)} aria-expanded={ouvert === i}>
              <span className="num">{i + 1}</span>{el[schema.resume] || <em>Sans titre</em>}
              {el.categorie && <span className="pastille-cat">{el.categorie === 'web' ? 'Web' : 'Sécurité'}</span>}
              {el.image && <span className="pastille-cat image"><i className="fa-solid fa-image" aria-hidden="true"></i>Image</span>}
              <i className="fa-solid fa-chevron-down" aria-hidden="true"></i>
            </button>
            {!fixe && !filtre && <>
              <button className="icone" onClick={() => deplacer(i, -1)} disabled={i === 0} aria-label="Monter"><i className="fa-solid fa-arrow-up" aria-hidden="true"></i></button>
              <button className="icone" onClick={() => deplacer(i, 1)} disabled={i === liste.length - 1} aria-label="Descendre"><i className="fa-solid fa-arrow-down" aria-hidden="true"></i></button>
              <button className="icone danger" onClick={() => supprimer(i)} aria-label="Supprimer"><i className="fa-solid fa-trash" aria-hidden="true"></i></button>
            </>}
          </div>
          {ouvert === i && <Formulaire champs={schema.champs} valeur={el} annoncer={annoncer} changer={(v) => changer(liste.map((x, k) => (k === i ? v : x)))} />}
        </div>
      ))}
      {!fixe && !filtre && liste.length < schema.max && <button className="ajouter" onClick={ajouter}><i className="fa-solid fa-plus" aria-hidden="true"></i>Ajouter</button>}
    </div>
  )
}
