// Petit drapeau du pays (images fournies avec le site, aucun appel extérieur)
export default function Drapeau({ code }) {
  const ok = /^[A-Z]{2}$/.test(code || '') && code !== 'XX'
  return ok ? <span className={'fi fi-' + code.toLowerCase() + ' drapeau'} aria-hidden="true"></span> : <i className="fa-solid fa-earth-africa drapeau" aria-hidden="true"></i>
}
