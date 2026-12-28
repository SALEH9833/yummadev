import { useEffect, useState } from 'react'

const calme = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

// Écrit chaque rôle lettre par lettre, l'efface, puis passe au suivant
export default function Roles({ texte }) {
  const roles = String(texte || '').split('·').map((r) => r.trim()).filter(Boolean)
  const [etat, setEtat] = useState({ i: 0, n: calme ? 999 : 0, efface: false })

  useEffect(() => {
    if (calme || roles.length === 0) return
    const role = roles[etat.i % roles.length]
    let delai = etat.efface ? 35 : 75
    if (!etat.efface && etat.n >= role.length) delai = 1800
    if (etat.efface && etat.n === 0) delai = 300
    const id = setTimeout(() => {
      setEtat((e) => {
        const r = roles[e.i % roles.length]
        if (!e.efface && e.n >= r.length) return { ...e, efface: true }
        if (e.efface && e.n === 0) return { i: e.i + 1, n: 0, efface: false }
        return { ...e, n: e.n + (e.efface ? -1 : 1) }
      })
    }, delai)
    return () => clearTimeout(id)
  }, [etat, roles])

  if (roles.length === 0) return null
  const role = roles[etat.i % roles.length]
  return (
    <p className="roles" aria-label={roles.join(', ')}>
      <span aria-hidden="true">{role.slice(0, etat.n)}</span><span className="curseur" aria-hidden="true"></span>
    </p>
  )
}
