// Les petites animations de la page, branchées une fois au chargement.
// Chaque bloc correspond à une des animations de la vidéo.

const calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const souris = () => matchMedia('(hover: hover) and (pointer: fine)').matches
const Q = (q, r = document) => [...r.querySelectorAll(q)]

// Défilement doux et freiné vers une position
export function allerA(y) {
  if (calme()) { scrollTo(0, y); return }
  const d = scrollY, dist = y - d, duree = Math.min(1400, 450 + Math.abs(dist) * 0.2), t0 = performance.now()
  const pas = (t) => {
    const k = Math.min(1, (t - t0) / duree)
    const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
    scrollTo(0, d + dist * e)
    if (k < 1) requestAnimationFrame(pas)
  }
  requestAnimationFrame(pas)
}

export function allerVers(id) {
  const cible = document.getElementById(id)
  if (cible) allerA(cible.getBoundingClientRect().top + scrollY - (id === 'accueil' ? 0 : 20))
}

export function activerInteractions() {
  const nettoyage = []
  const ecouter = (cible, type, f, o) => { cible.addEventListener(type, f, o); nettoyage.push(() => cible.removeEventListener(type, f, o)) }

  // Liens internes : défilement doux
  ecouter(document, 'click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    e.preventDefault()
    allerVers(a.getAttribute('href').slice(1))
  })

  // Apparition au défilement
  const io = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (!e.isIntersecting) return
    const el = e.target
    const i = [...el.parentElement.children].filter((x) => x.classList.contains('rv')).indexOf(el)
    el.style.transitionDelay = Math.max(0, Math.min(i, 5)) * 0.08 + 's'
    el.classList.add('vu')
    io.unobserve(el)
    setTimeout(() => { el.classList.remove('rv', 'vu'); el.style.transitionDelay = '' }, 1400)
  }), { threshold: 0.12, rootMargin: '0px 0px -30px' })
  Q('.rv').forEach((el) => io.observe(el))
  nettoyage.push(() => io.disconnect())

  // Les chiffres qui montent
  const io2 = new IntersectionObserver((entrees) => entrees.forEach((e) => {
    if (!e.isIntersecting) return
    const b = e.target, n = +b.dataset.n, t0 = performance.now()
    io2.unobserve(b)
    if (calme()) return
    const f = (t) => { const k = Math.min(1, (t - t0) / 900); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f) }
    requestAnimationFrame(f)
  }), { threshold: 0.6 })
  Q('[data-n]').forEach((b) => io2.observe(b))
  nettoyage.push(() => io2.disconnect())

  // Onde au clic
  ecouter(document, 'pointerdown', (e) => {
    const el = e.target.closest('.btn,.lien,.filtres button,#ctl button,nav a,nav button,#menu a,#haut')
    if (!el) return
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2, o = document.createElement('span')
    o.className = 'onde'
    Object.assign(o.style, { width: d + 'px', height: d + 'px', left: e.clientX - r.left - d / 2 + 'px', top: e.clientY - r.top - d / 2 + 'px' })
    el.appendChild(o)
    setTimeout(() => o.remove(), 650)
  })

  if (calme() || !souris()) return () => nettoyage.forEach((f) => f())

  // Boutons magnétiques
  Q('.aimant,.filtres button,#haut').forEach((b) => {
    ecouter(b, 'pointermove', (e) => {
      const r = b.getBoundingClientRect()
      b.style.transition = 'transform .15s'
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px,${(e.clientY - r.top - r.height / 2) * 0.32}px)`
    })
    ecouter(b, 'pointerleave', () => { b.style.transition = 'transform .55s cubic-bezier(.2,1.6,.4,1)'; b.style.transform = '' })
  })

  // La photo qui bouge avec la souris
  const accueil = document.getElementById('accueil'), couches = Q('#portrait [data-p]')
  if (accueil) {
    ecouter(accueil, 'pointermove', (e) => {
      const r = accueil.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1
      couches.forEach((c) => { const k = +c.dataset.p; c.style.transform = `translate(${x * k}px,${y * k}px)` })
    })
    ecouter(accueil, 'pointerleave', () => couches.forEach((c) => { c.style.transform = '' }))
  }

  // Cartes qui s'inclinent
  Q('.postale,.billet,.carte,.projet .panneau').forEach((el) => {
    el.classList.add('tilt')
    const reflet = document.createElement('span')
    reflet.className = 'reflet'
    el.appendChild(reflet)
    const fort = el.classList.contains('billet') ? 4 : 9
    ecouter(el, 'pointermove', (e) => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      el.classList.add('bouge')
      el.style.setProperty('--ry', (x - 0.5) * fort + 'deg')
      el.style.setProperty('--rx', (0.5 - y) * fort + 'deg')
      el.style.setProperty('--gx', x * 100 + '%')
      el.style.setProperty('--gy', y * 100 + '%')
    })
    ecouter(el, 'pointerleave', () => { el.classList.remove('bouge'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') })
    nettoyage.push(() => reflet.remove())
  })

  return () => nettoyage.forEach((f) => f())
}
