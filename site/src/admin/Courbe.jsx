const dateCourte = (iso) => new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })

// Histogramme des visites jour par jour
export default function Courbe({ jours }) {
  const max = Math.max(1, ...jours.map((j) => j.nombre))
  const W = 600, H = 150, l = W / jours.length
  return (
    <svg className="courbe" viewBox={`0 0 ${W} ${H + 22}`} role="img" aria-label={`Visites par jour sur ${jours.length} jours`}>
      {[0.5, 1].map((f) => <line key={f} x1="0" x2={W} y1={H - H * f} y2={H - H * f} className="grille-ligne" />)}
      {jours.map((j, k) => {
        const h = Math.max(j.nombre ? 4 : 1.5, (j.nombre / max) * (H - 8))
        return <rect key={j.jour} x={k * l + l * 0.18} y={H - h} width={l * 0.64} height={h} rx="3" className={j.nombre ? 'barre-jour' : 'barre-vide'}><title>{dateCourte(j.jour)} : {j.nombre} visite{j.nombre > 1 ? 's' : ''}</title></rect>
      })}
      <text x="0" y={H + 17} className="axe">{dateCourte(jours[0].jour)}</text>
      <text x={W} y={H + 17} className="axe" textAnchor="end">aujourd'hui</text>
      <text x="0" y="12" className="axe">{max} max</text>
    </svg>
  )
}

