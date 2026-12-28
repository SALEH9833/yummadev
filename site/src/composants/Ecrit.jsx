import { useVu } from '../outils/useVu.js'

// Un mot écrit à la main qui se trace quand il arrive à l'écran, puis se balance doucement
export default function Ecrit({ children }) {
  const [ref, vu] = useVu(0.5)
  return (
    <span ref={ref} className={'ecrit' + (vu ? ' vu' : '')}>
      <span className="mot">{children}</span>
      <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12 C 60 2, 120 18, 180 9 S 270 6, 296 12" /></svg>
    </span>
  )
}
