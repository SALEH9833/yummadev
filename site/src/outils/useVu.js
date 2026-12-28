import { useEffect, useRef, useState } from 'react'

// Vrai quand l'élément est à l'écran. Repasse à faux quand il sort complètement,
// pour que l'animation se rejoue au prochain passage.
const calme = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

export function useVu(seuil = 0.4) {
  const ref = useRef(null)
  const [vu, setVu] = useState(calme)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (calme) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio >= seuil) setVu(true)
      else if (!e.isIntersecting) setVu(false)
    }, { threshold: [0, seuil] })
    io.observe(el)
    return () => io.disconnect()
  }, [seuil])
  return [ref, vu]
}
