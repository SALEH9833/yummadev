// Ce que tu fais, en étiquettes fixes sous ton nom
export default function Roles({ texte }) {
  const roles = String(texte || '').split('·').map((r) => r.trim()).filter(Boolean)
  if (roles.length === 0) return null
  return (
    <ul className="roles" aria-label="Ce que je fais">
      {roles.map((r, i) => <li key={r} className={i === 0 ? 'principal' : ''}>{r}</li>)}
    </ul>
  )
}
