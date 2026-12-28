import { useEffect, useState } from 'react'
import { useContenu } from '../contexte.js'
import { useVu } from '../outils/useVu.js'

const ICONES = ['fa-code-branch', 'fa-certificate', 'fa-briefcase', 'fa-language']

function Compteur({ valeur, vu }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!vu) return
    let id = 0
    const t0 = performance.now()
    const pas = (t) => { const k = Math.min(1, (t - t0) / 1100); setN(Math.round(valeur * (1 - Math.pow(1 - k, 3)))); if (k < 1) id = requestAnimationFrame(pas) }
    id = requestAnimationFrame(pas)
    return () => { cancelAnimationFrame(id); setN(0) }
  }, [vu, valeur])
  return <>{n}</>
}

function Carte({ c, i }) {
  const [ref, vu] = useVu(0.6)
  const nombre = /^\d{1,6}$/.test(String(c.valeur))
  return (
    <div ref={ref} className={vu ? 'vu' : ''} style={{ '--d': i * 0.6 + 's' }}>
      <span className="ico"><i className={'fa-solid ' + ICONES[i % ICONES.length]} aria-hidden="true"></i></span>
      <b aria-label={String(c.valeur)}>
        {nombre ? <Compteur valeur={Number(c.valeur)} vu={vu} /> : [...String(c.valeur)].map((l, k) => <i key={k} style={{ '--k': k }} aria-hidden="true">{l}</i>)}
      </b>
      <span>{c.texte}</span>
    </div>
  )
}

export default function Chiffres() {
  const { chiffres: CHIFFRES } = useContenu()
  return <div className="chiffres">{CHIFFRES.map((c, i) => <Carte key={i + c.texte} c={c} i={i} />)}</div>
}
